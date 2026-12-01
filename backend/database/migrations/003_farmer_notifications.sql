-- KisanSetu in-app farmer notifications
CREATE TABLE IF NOT EXISTS farmer_notifications (
  id BIGINT NOT NULL AUTO_INCREMENT,
  farmer_id INT NOT NULL,
  booking_id INT NULL,
  notification_type VARCHAR(40) NOT NULL,
  title VARCHAR(120) NOT NULL,
  message VARCHAR(500) NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  read_at DATETIME NULL,
  PRIMARY KEY (id),
  KEY idx_farmer_notifications_unread (farmer_id, is_read, created_at),
  CONSTRAINT fk_farmer_notifications_farmer FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE CASCADE,
  CONSTRAINT fk_farmer_notifications_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
