SELECT 
    l.first_name,
    l.last_name,
    l.email,
    l.lead_status,
    p.address,
    p.listing_price,
    pi.inquiry_type,
    pi.inquiry_date
FROM leads l
INNER JOIN property_inquiries pi ON l.id = pi.lead_id
LEFT JOIN properties p ON pi.property_id = p.id
WHERE l.lead_status IN ('new', 'contacted', 'qualified')
    AND p.listing_status = 'active'
    AND (
        l.budget_min IS NULL
        OR l.budget_max IS NULL
        OR p.listing_price BETWEEN l.budget_min AND l.budget_max
    )
ORDER BY pi.inquiry_date DESC;