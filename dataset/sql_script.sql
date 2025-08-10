CREATE DATABASE warehouse;

CREATE TABLE inventory (
	id SERIAL PRIMARY KEY,
	sku VARCHAR(20),
    product_name TEXT,
	quantity INT,
    last_scanned TIMESTAMP,
	status VARCHAR(10) -- IN or OUT
);

// Script that can be run on PSQL to copy contents of csv to table:
COPY inventory(sku, product_name, quantity, last_scanned, status) FROM '/data/inventory_data.csv' DELIMITER ',' CSV HEADER;