//go:build linux

package main

import (
	"io/fs"
	"path/filepath"
	"strings"
	"time"

	"github.com/shirou/gopsutil/v4/disk"
)

// diskMetrics 返回实际可用文件系统容量（MiB）。
// 容器 overlay 的 statfs 往往是宿主机容量：若配置了分配容量（面板节点设置），
// 以分配容量为总容量，已用按容器可见文件实际占用估算，不再把母鸡容量计入。
func diskMetrics(overrideGB float64, cachedUsed *uint64, cachedAt *time.Time) (totalMiB, usedMiB uint64, pct float64, err error) {
	usage, err := disk.Usage("/")
	if err != nil {
		return 0, 0, 0, err
	}
	total, used := usage.Total, usage.Used
	if overrideGB > 0 {
		override := uint64(overrideGB * 1024 * 1024 * 1024)
		if override < total {
			total = override
			if cachedUsed == nil || time.Since(*cachedAt) > 10*time.Minute {
				estimate := estimateVisibleUsed()
				if cachedUsed != nil {
					*cachedUsed = estimate
					*cachedAt = time.Now()
				}
				used = estimate
			} else {
				used = *cachedUsed
			}
			if used > total {
				used = total
			}
		}
	}
	if total > 0 {
		pct = float64(used) / float64(total) * 100
	}
	return total / 1024 / 1024, used / 1024 / 1024, pct, nil
}

// estimateVisibleUsed 统计容器内可见文件占用（合并视图），跳过伪文件系统，
// 不跟随符号链接；带时间上限，避免大目录拖慢采样。
func estimateVisibleUsed() uint64 {
	var total uint64
	deadline := time.Now().Add(20 * time.Second)
	_ = filepath.WalkDir("/", func(path string, entry fs.DirEntry, err error) error {
		if err != nil {
			if entry != nil && entry.IsDir() {
				return filepath.SkipDir
			}
			return nil
		}
		if entry.IsDir() {
			switch path {
			case "/proc", "/sys", "/dev", "/run":
				return filepath.SkipDir
			}
			if strings.HasPrefix(path, "/var/lib/docker") {
				return filepath.SkipDir
			}
			return nil
		}
		if entry.Type().IsRegular() {
			if info, err := entry.Info(); err == nil {
				total += uint64(info.Size())
			}
		}
		if time.Now().After(deadline) {
			return filepath.SkipAll
		}
		return nil
	})
	return total
}
