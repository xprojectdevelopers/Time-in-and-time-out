-- Create employees table
CREATE TABLE IF NOT EXISTS employees (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create attendance table
CREATE TABLE IF NOT EXISTS attendance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id TEXT NOT NULL REFERENCES employees(id),
  time_in TIMESTAMP,
  time_out TIMESTAMP,
  date DATE NOT NULL,
  status TEXT CHECK (status IN ('On Time', 'Late', 'Absent', 'Early Out')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_attendance_employee_id ON attendance(employee_id);
CREATE INDEX IF NOT EXISTS idx_attendance_date ON attendance(date);

-- Insert sample employees
INSERT INTO employees (id, name, role) VALUES
  ('MSB-2025-0001', 'Lisa Manobal', 'Barber'),
  ('MSB-2025-0002', 'John Smith', 'Barber'),
  ('MSB-2025-0003', 'Maria Garcia', 'Barber'),
  ('MSB-2025-0004', 'Ahmed Hassan', 'Barber')
ON CONFLICT (id) DO NOTHING;
