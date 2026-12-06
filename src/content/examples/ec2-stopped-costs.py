from decimal import Decimal

# One full 30-day month. Replace the rates with your regional prices.
storage_gb = Decimal("200")
storage_per_gb_month = Decimal("0.08")
retained_ipv4_addresses = Decimal("1")
ipv4_per_hour = Decimal("0.005")
hours = Decimal("30") * Decimal("24")

storage = storage_gb * storage_per_gb_month
ipv4 = retained_ipv4_addresses * hours * ipv4_per_hour
total = storage + ipv4

print(f"EBS storage: US${storage:.2f}")
print(f"Retained IPv4: US${ipv4:.2f}")
print(f"Total for these two charges: US${total:.2f}")
