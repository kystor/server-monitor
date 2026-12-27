//go:build linux

package main

import (
	"errors"
	"testing"
)

func fakeFS(files map[string]string) func(string) ([]byte, error) {
	return func(path string) ([]byte, error) {
		if data, ok := files[path]; ok {
			return []byte(data), nil
		}
		return nil, errors.New("not found")
	}
}
func noEnv(string) string { return "" }

func TestDetectVirt(t *testing.T) {
	cases := []struct {
		name  string
		files map[string]string
		want  string
	}{
		{"docker标记", map[string]string{"/.dockerenv": ""}, "Docker"},
		{"lxc环境变量", map[string]string{"/proc/1/environ": "container=lxc\x00"}, "LXC"},
		{"openvz", map[string]string{"/proc/vz/veinfo": "101"}, "OpenVZ"},
		{"kvm dmi", map[string]string{"/sys/class/dmi/id/sys_vendor": "QEMU", "/proc/cpuinfo": "flags: hypervisor"}, "KVM"},
		{"vmware", map[string]string{"/sys/class/dmi/id/sys_vendor": "VMware, Inc."}, "VMware"},
		{"hyperv", map[string]string{"/sys/class/dmi/id/sys_vendor": "Microsoft Corporation", "/sys/class/dmi/id/product_name": "Virtual Machine"}, "Hyper-V"},
		{"xen", map[string]string{"/sys/class/dmi/id/sys_vendor": "Xen"}, "Xen"},
		{"物理机", map[string]string{"/sys/class/dmi/id/sys_vendor": "Dell Inc.", "/proc/cpuinfo": "flags: fpu"}, "Bare Metal"},
		{"nat kvm不误判容器", map[string]string{
			"/sys/class/dmi/id/sys_vendor": "QEMU",
			"/proc/1/cgroup":               "0::/init.scope",
			"/proc/self/mountinfo":         "1 0 8:1 / / rw - ext4 /dev/vda1 rw\n2 0 0:22 / /sys/fs/cgroup rw - cgroup2 cgroup rw",
		}, "KVM"},
		{"商家改名dmi的kvm", map[string]string{"/sys/class/dmi/id/sys_vendor": "LowEndCloud", "/proc/cpuinfo": "flags: hypervisor"}, "KVM"},
		{"未知", map[string]string{}, "Unknown"},
		{"嵌套docker优先", map[string]string{"/.dockerenv": "", "/sys/class/dmi/id/sys_vendor": "QEMU"}, "Docker"},
	}
	for _, c := range cases {
		if got := detectVirt(fakeFS(c.files), noEnv); got != c.want {
			t.Errorf("%s: got %s want %s", c.name, got, c.want)
		}
	}
}
