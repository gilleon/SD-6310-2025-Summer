SELECT 
    climbers.climber_name,
    climbing_routes.route_name,
    climbing_routes.grade,
    climbing_logs.completed,
    climbing_logs.attempt_date
FROM climbers
LEFT JOIN climbing_logs ON climbers.id = climbing_logs.climber_id
INNER JOIN climbing_routes ON climbing_logs.route_id = climbing_routes.id