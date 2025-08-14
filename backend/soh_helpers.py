import numpy as np
import random

def estimate_range(soh_percent, battery_capacity, efficiency):
    """Estimate range based on SOH, capacity, and efficiency"""
    # SOH affects available capacity
    effective_capacity = battery_capacity * (soh_percent / 100)
    
    # Range = capacity / efficiency (kWh / (kWh/100km) = km)
    range_km = effective_capacity / (efficiency / 100)
    
    return max(0, range_km)

def optimize_route_genetic(start_point, end_point, charging_stations, vehicle_data):
    """Simple genetic algorithm for route optimization"""
    # Placeholder for genetic algorithm
    # In real implementation, this would use your trained model
    
    # For now, return a simple route
    route = {
        'waypoints': [start_point, end_point],
        'distance': 25.5,
        'duration': 45,
        'charging_stops': []
    }
    
    return route

def calculate_energy_consumption(distance, efficiency, terrain_factor=1.0):
    """Calculate energy consumption for a given distance"""
    # Energy = distance * efficiency * terrain_factor
    energy_kwh = distance * (efficiency / 100) * terrain_factor
    return energy_kwh