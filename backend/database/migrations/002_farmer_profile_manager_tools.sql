-- KisanSetu farmer profile, document register and manager tools
-- Apply once after migration 001_payment_foundation.sql.

ALTER TABLE farmers
  ADD COLUMN village VARCHAR(100) NULL,
  ADD COLUMN district VARCHAR(100) NULL,
  ADD COLUMN state VARCHAR(100) NULL,
  ADD COLUMN pincode VARCHAR(10) NULL,
  ADD COLUMN address VARCHAR(255) NULL;

CREATE TABLE IF NOT EXISTS farmer_documents (
  id INT NOT NULL AUTO_INCREMENT,
  farmer_id INT NOT NULL,
  document_type ENUM('land_record', 'bank_proof', 'identity_verified_offline', 'other') NOT NULL,
  display_name VARCHAR(120) NOT NULL,
  verification_status ENUM('submitted', 'verified', 'rejected') NOT NULL DEFAULT 'submitted',
  consent_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
  notes VARCHAR(255) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_farmer_documents_farmer (farmer_id, created_at),
  CONSTRAINT fk_farmer_documents_farmer FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
