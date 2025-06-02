SELECT
    ad_bookings.id AS "bookingId",
    ad_bookings.customer_id AS "customerId",
    ad_listings.title AS "listingTitle",
    ad_bookings.appointment_date,
    ad_bookings.appointment_time,
    ad_listings.price,
    customer.name AS "customerName",
    customer.email AS "customerEmail",
    ad_bookings.status
FROM ad_bookings
INNER JOIN ad_listings ON ad_bookings.listing_id = ad_listings.id
LEFT JOIN ad_users AS customer ON ad_bookings.customer_id = customer.id
WHERE ad_bookings.status = 'confirmed';