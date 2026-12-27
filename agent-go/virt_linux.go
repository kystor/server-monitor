//go:build linux

package main

import (
	"os"
	"strings"
)

// detectVirt 只展示实际运行环境：容器优先于底层虚拟化。
// 综合容器标记、cgroup、DMI 与 CPU 标志判断，不因 NAT 网络误判为容器，
// 无法确认时返回 Unknown，不强制归类。
func detectVirt(readFile func(string) ([]byte, error), getenv func(string) string) string {
	read := func(path string) string {
		data, _ := readFile(path)
		return strings.ToLower(string(data))
	}
	// OpenVZ：/proc/vz 存在且无 /proc/bc 时为容器内。
	if _, err := readFile("/proc/vz/veinfo"); err == nil {
		return "OpenVZ"
	}
	// 容器运行时标记。
	if _, err := readFile("/.dockerenv"); err == nil {
		return "Docker"
	}
	if value := getenv("container"); value != "" {
		return containerName(value)
	}
	for _, entry := range strings.Split(read("/proc/1/environ"), "\x00") {
		if value, ok := strings.CutPrefix(entry, "container="); ok && value != "" {
			return containerName(value)
		}
	}
	if data := read("/run/systemd/container"); strings.TrimSpace(data) != "" {
		return containerName(strings.TrimSpace(data))
	}
	cgroup := read("/proc/1/cgroup") + read("/proc/self/cgroup")
	for _, marker := range []struct{ needle, name string }{
		{"docker", "Docker"}, {"kubepods", "Docker"}, {"containerd", "Docker"},
		{"libpod", "Docker"}, {"lxc", "LXC"},
	} {
		if strings.Contains(cgroup, marker.needle) {
			return marker.name
		}
	}
	// 隔离 cgroup 子树 + overlay 根的组合证据（与安装器判断一致）才算容器，
	// 单独的 NAT 网络、普通 KVM 的 cgroup 挂载不算。
	if containerEvidence(readFile, getenv) != "" {
		// 无明确运行时名称时按 Docker 容器展示（最常见的 overlay 容器）。
		return "Docker"
	}
	// 虚拟机：DMI 信息优先。
	dmi := read("/sys/class/dmi/id/sys_vendor") + " " + read("/sys/class/dmi/id/product_name") + " " + read("/sys/class/dmi/id/board_vendor")
	for _, marker := range []struct{ needle, name string }{
		{"qemu", "KVM"}, {"kvm", "KVM"}, {"bochs", "KVM"},
		{"vmware", "VMware"}, {"virtualbox", "VirtualBox"},
		{"microsoft corporation", "Hyper-V"}, {"hyper-v", "Hyper-V"},
		{"xen", "Xen"}, {"openstack", "KVM"}, {"alibaba", "KVM"}, {"amazon ec2", "KVM"},
	} {
		if strings.Contains(dmi, marker.needle) {
			return marker.name
		}
	}
	cpuinfo := read("/proc/cpuinfo")
	if strings.Contains(cpuinfo, "hypervisor") {
		// VMware/Hyper-V/Xen 已由上面的 DMI 标记区分；剩余带 hypervisor
		// 标志的虚拟机绝大多数是 KVM/QEMU（商家常把 DMI 改成自家品牌，
		// 如 LowEndCloud，systemd-detect-virt 靠 CPUID 签名判为 kvm）。
		return "KVM"
	}
	if strings.TrimSpace(dmi) != "" {
		return "Bare Metal"
	}
	return "Unknown"
}

func containerName(value string) string {
	switch strings.ToLower(strings.TrimSpace(value)) {
	case "lxc", "lxc-libvirt":
		return "LXC"
	case "openvz":
		return "OpenVZ"
	default:
		// docker、podman、oci、systemd-nspawn 等统一按容器展示为 Docker，
		// 避免前端出现五花八门的运行时名称。
		return "Docker"
	}
}

func currentVirt() string {
	return detectVirt(os.ReadFile, os.Getenv)
}
