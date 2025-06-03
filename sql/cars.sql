SELECT 
    v.model_name,
    v.vehicle_type,
    v.model_year,
    v.horsepower,
    v.torque_lb_ft,
    v.engine_displacement,
    v.weight_lbs,
    
    m.company_name AS manufacturer,
    m.country AS manufacturer_country,
    m.specialty,
    
    pt.zero_to_sixty_seconds,
    pt.quarter_mile_seconds,
    pt.top_speed_mph,
    pt.track_name,
    
    CONCAT(td.first_name, ' ', td.last_name) AS test_driver,
    td.specialty AS driver_specialty,
    
    ROUND((v.horsepower::DECIMAL / (v.weight_lbs::DECIMAL / 1000)), 2) AS hp_per_1000_lbs,
    
    CASE 
        WHEN v.horsepower < 300 THEN 'Standard Power'
        WHEN v.horsepower BETWEEN 300 AND 499 THEN 'High Performance'
        WHEN v.horsepower BETWEEN 500 AND 649 THEN 'Super High Performance'
        ELSE 'Extreme Performance'
    END AS power_category,
    
    RANK() OVER (
        PARTITION BY v.vehicle_type, m.country 
        ORDER BY v.horsepower DESC
    ) AS country_type_rank

FROM vehicles v

INNER JOIN manufacturers m ON v.manufacturer_id = m.manufacturer_id

LEFT JOIN performance_tests pt ON v.vehicle_id = pt.vehicle_id

LEFT JOIN test_drivers td ON pt.driver_id = td.driver_id

ORDER BY 
    v.vehicle_type,
    v.horsepower DESC,
    m.country;