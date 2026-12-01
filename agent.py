
import psutil
import time
from database import save_report

print("===== ServerGuard Monitoring Agent =====")

while True:
    cpu_usage = psutil.cpu_percent(interval=1)
    memory = psutil.virtual_memory()
    disk = psutil.disk_usage("/")

    print("\n----- System Status -----")
    print(f"CPU Usage: {cpu_usage}%")
    print(f"RAM Usage: {memory.percent}%")
    print(f"Disk Usage: {disk.percent}%")

    if cpu_usage > 80:
        print("WARNING: High CPU Usage!")

    if memory.percent > 90:
        print("WARNING: High RAM Usage!")

    if disk.percent > 90:
        print("WARNING: Low Disk Space!")

    time.sleep(5)


    print("\n----- Top 5 CPU Processes -----")

    processes = []

    for process in psutil.process_iter(["pid", "name", "cpu_percent"]):
        try:
            processes.append(process.info)
        except (psutil.NoSuchProcess, psutil.AccessDenied):
            continue

    processes.sort(
        key=lambda process: process["cpu_percent"] or 0,
        reverse=True
    )

    for process in processes[:5]:
        print(
            f"PID: {process['pid']} | "
            f"Name: {process['name']} | "
            f"CPU: {process['cpu_percent']}%"
        )
        
    print("\n----- Top 5 RAM Processes -----")

    processes = []

    for process in psutil.process_iter(["pid", "name", "memory_percent"]):
        try:
            processes.append(process.info)
        except (psutil.NoSuchProcess, psutil.AccessDenied):
            continue

    processes.sort(
        key=lambda process: process["memory_percent"] or 0,
        reverse=True
    )

    for process in processes[:5]:
        print(
            f"PID: {process['pid']} | "
            f"Name: {process['name']} | "
            f"RAM: {process['memory_percent']:.2f}%"
        )

    print("\n----- Network Monitoring -----")

    network = psutil.net_io_counters()

    sent_mb = network.bytes_sent / (1024 ** 2)
    received_mb = network.bytes_recv / (1024 ** 2)

    print(f"Data Sent: {sent_mb:.2f} MB")
    print(f"Data Received: {received_mb:.2f} MB")
    # Prepare system report
    report = {
        "cpu": cpu_usage,
        "memory": memory.percent,
        "disk": disk.percent,
        "network": {
            "sent_mb": round(sent_mb, 2),
            "received_mb": round(received_mb, 2)
        }
    }

    # Save report to SQLite
    save_report(report)
    interfaces = psutil.net_if_stats()

    for interface, stats in interfaces.items():
        status = "UP" if stats.isup else "DOWN"
        print(f"Interface: {interface} | Status: {status}")

