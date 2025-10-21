"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Trash2, Edit2, ArrowLeft } from "lucide-react"

interface Employee {
  id: string
  name: string
  role: string
  email?: string
  phone?: string
}

export function EmployeeManagement() {
  const [employees, setEmployees] = useState<Employee[]>([
    { id: "MSB-2025-0001", name: "Lisa Manobal", role: "Barber", email: "lisa@molave.com", phone: "555-0001" },
    { id: "MSB-2025-0002", name: "John Smith", role: "Barber", email: "john@molave.com", phone: "555-0002" },
    { id: "MSB-2025-0003", name: "Maria Garcia", role: "Barber", email: "maria@molave.com", phone: "555-0003" },
    { id: "MSB-2025-0004", name: "Ahmed Hassan", role: "Barber", email: "ahmed@molave.com", phone: "555-0004" },
  ])

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState<Employee>({
    id: "",
    name: "",
    role: "Barber",
    email: "",
    phone: "",
  })

  const handleAddNew = () => {
    setFormData({ id: "", name: "", role: "Barber", email: "", phone: "" })
    setEditingId(null)
    setShowForm(true)
  }

  const handleEdit = (employee: Employee) => {
    setFormData(employee)
    setEditingId(employee.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter((emp) => emp.id !== id))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.id) {
      alert("Please fill in all required fields")
      return
    }

    if (editingId) {
      // Update existing employee
      setEmployees(employees.map((emp) => (emp.id === editingId ? formData : emp)))
    } else {
      // Add new employee
      if (employees.some((emp) => emp.id === formData.id)) {
        alert("Employee ID already exists")
        return
      }
      setEmployees([...employees, formData])
    }

    setShowForm(false)
    setFormData({ id: "", name: "", role: "Barber", email: "", phone: "" })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Employee Management</h1>
          <p className="text-muted-foreground mt-1">Manage barbers and staff</p>
        </div>
        <div className="flex gap-2">
          <Link href="/">
            <Button variant="outline" className="gap-2 bg-transparent">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
          <Button onClick={handleAddNew} className="gap-2">
            <Plus className="w-4 h-4" />
            Add Employee
          </Button>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            {editingId ? "Edit Employee" : "Add New Employee"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Employee ID *</label>
                <Input
                  type="text"
                  value={formData.id}
                  onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                  placeholder="e.g., MSB-2025-0001"
                  disabled={!!editingId}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Role</label>
                <Input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  placeholder="e.g., Barber"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <Input
                  type="email"
                  value={formData.email || ""}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
                <Input
                  type="tel"
                  value={formData.phone || ""}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="555-0000"
                />
              </div>
            </div>
            <div className="flex gap-2 pt-4">
              <Button type="submit" className="flex-1">
                {editingId ? "Update Employee" : "Add Employee"}
              </Button>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Employees List */}
      <Card className="overflow-hidden">
        {employees.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            <p>No employees found. Add one to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted border-b border-border">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Employee ID</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Role</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Email</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Phone</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id} className="border-b border-border hover:bg-muted transition-colors">
                    <td className="px-4 py-3 text-sm font-mono text-foreground">{employee.id}</td>
                    <td className="px-4 py-3 text-sm text-foreground">{employee.name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{employee.role}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{employee.email || "—"}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">{employee.phone || "—"}</td>
                    <td className="px-4 py-3 text-sm">
                      <div className="flex gap-2">
                        <Button onClick={() => handleEdit(employee)} variant="outline" size="sm" className="gap-1">
                          <Edit2 className="w-3 h-3" />
                          Edit
                        </Button>
                        <Button
                          onClick={() => handleDelete(employee.id)}
                          variant="destructive"
                          size="sm"
                          className="gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
