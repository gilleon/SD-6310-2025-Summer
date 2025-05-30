SELECT 
	a.appointment_date
	, a.appointment_description
	, a.appointment_details
	, p.pet_name
	, p.pet_date_of_birth
	, AGE(CURRENT_DATE, p.pet_date_of_birth) AS pet_age
	, v.vet_name
	, v.vet_email
FROM appointments a
JOIN pets p
	ON p.id = a.appointment_pet_id
LEFT JOIN vets v
	ON v.id = a.appointment_vet_id