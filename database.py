import sqlite3

def create_database():
    connection = sqlite3.connect("serverguard.db")

    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS system_reports (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            cpu REAL,
            memory REAL,
            disk REAL,
            network_sent REAL,
            network_received REAL
        )
    """)

    connection.commit()
    connection.close()

    print("Database created successfully!")

if __name__ == "__main__":
    create_database()
def save_report(report):
    connection = sqlite3.connect("serverguard.db")
    cursor = connection.cursor()

    cursor.execute("""
        INSERT INTO system_reports
        (cpu, memory, disk, network_sent, network_received)
        VALUES (?, ?, ?, ?, ?)
    """, (
        report["cpu"],
        report["memory"],
        report["disk"],
        report["network"]["sent_mb"],
        report["network"]["received_mb"]
    ))

    connection.commit()
    connection.close()

    print("Report saved to database!")
def get_reports(limit=10):
    connection = sqlite3.connect("serverguard.db")
    cursor = connection.cursor()

    cursor.execute("""
        SELECT * FROM system_reports
        ORDER BY id DESC
        LIMIT ?
    """, (limit,))

    reports = cursor.fetchall()
    connection.close()

    return reports
