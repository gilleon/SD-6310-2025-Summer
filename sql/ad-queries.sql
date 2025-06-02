SELECT 
listing_id AS "listing_id", 
customer_id,
appointment_date,
appointment_time,
status,
created_at
FROM ad_bookings
INNER JOIN ad_listings ON ad_bookings.customer_id = customer.id
LEFT JOIN ad_listings ON ad_users.status = 'business'

GROUP BY ad_listings.id