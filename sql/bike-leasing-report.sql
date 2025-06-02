SELECT
    c.name AS customer_name,
    c.email,
    b.model AS bike_model,
    br.name AS brand,
    b.price_per_day,
    l.lease_start,
    l.lease_end
FROM leases l
INNER JOIN customers c ON l.customer_id = c.customer_id
LEFT JOIN bikes b ON l.bike_id = b.bike_id
LEFT JOIN brands br ON b.brand_id = br.brand_id
ORDER BY l.lease_start;
