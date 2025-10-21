-- Create employees table
CREATE TABLE IF NOT EXISTS employees (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create attendance table
CREATE TABLE IF NOT EXISTS attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id TEXT NOT NULL REFERENCES employees(id),
  employee_name TEXT NOT NULL,
  time_in TIMESTAMP,
  time_out TIMESTAMP,
  date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(employee_id, date)
);

-- Insert sample employees
INSERT INTO employees (id, name, role) VALUES
  ('MSB-2025-0001', 'Lisa Manobal', 'Barber'),
  ('MSB-2025-0002', 'John Smith', 'Barber'),
  ('MSB-2025-0003', 'Maria Garcia', 'Barber'),
  ('MSB-2025-0004', 'Ahmed Hassan', 'Barber')
ON CONFLICT DO NOTHING;
