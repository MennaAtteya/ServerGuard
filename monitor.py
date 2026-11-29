import json
import psutil


def get_cpu_usage():
    return psutil.cpu_percent(interval=1)


def get_memory_usage():
    memory = psutil.virtual_memory()
    return memory.percent


def get_disk_usage():
    disk = psutil.disk_usage("/")
    return disk.percent


def get_network_usage():
    network = psutil.net_io_counters()

    return {
        "sent_mb": round(network.bytes_sent / (1024 ** 2), 2),
        "received_mb": round(network.bytes_recv / (1024 ** 2), 2)
    }

def get_top_cpu_processes(limit=5):
    processes = []

    for process in psutil.process_iter(
        ["pid", "name", "cpu_percent"]
    ):
        try:
            processes.append(process.info)
        except (psutil.NoSuchProcess, psutil.AccessDenied):
            continue

    processes.sort(
        key=lambda process: process["cpu_percent"] or 0,
        reverse=True
    )

    return processes[:limit]

import time


def get_top_cpu_processes(limit=5):
    processes = []

    for process in psutil.process_iter(["pid", "name"]):
        try:
            process.cpu_percent(interval=None)
            processes.append(process)
        except (psutil.NoSuchProcess, psutil.AccessDenied):
            continue

    time.sleep(1)

    results = []

    for process in processes:
        try:
            cpu = process.cpu_percent(interval=None)

            results.append({
                "pid": process.pid,
                "name": process.name(),
                "cpu_percent": cpu
            })

        except (psutil.NoSuchProcess, psutil.AccessDenied):
            continue

    results.sort(
        key=lambda item: item["cpu_percent"],
        reverse=True
    )

    return results[:limit]

def get_system_report():
    return {
        "cpu": get_cpu_usage(),
        "memory": get_memory_usage(),
        "disk": get_disk_usage(),
        "network": get_network_usage(),
        "top_processes": get_top_cpu_processes()
    }

def get_json_report():
    report = get_system_report()

    return json.dumps(
        report,
        indent=4
    )
def save_report():
    report = get_system_report()

    with open("latest_report.json", "w") as file:
        json.dump(report, file, indent=4)

    print("Report saved successfully!")
