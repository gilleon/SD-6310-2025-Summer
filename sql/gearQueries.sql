SELECT gear.id AS "gearId", gearBookings.renter_id, gear.title, start_date,end_date, price_per_day,renter.name, renter.email 
FROM gearBookings
INNER JOIN gear ON gearBookings.gear_id=gear.id
LEFT JOIN gearUsers AS renter ON gearBookings.renter_id = renter.id
WHERE gearBookings.status='confirmed';