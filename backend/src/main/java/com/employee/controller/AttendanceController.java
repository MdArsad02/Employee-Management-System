
package com.employee.controller;

import com.employee.entity.Attendance;
import com.employee.service.AttendanceService;
import com.employee.service.EmployeeService;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:5173")
public class AttendanceController {

    private final AttendanceService attendanceService;
    private final EmployeeService employeeService;

    public AttendanceController(
            AttendanceService attendanceService,
            EmployeeService employeeService) {

        this.attendanceService = attendanceService;
        this.employeeService = employeeService;
    }

    // Admin: View all attendance
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Attendance> getAllAttendance() {
        return attendanceService.getAllAttendance();
    }

    // Admin: View attendance of an employee
    @GetMapping("/employee/{employeeId}")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Attendance> getAttendanceByEmployee(
            @PathVariable Long employeeId) {

        return attendanceService.getAttendanceByEmployee(employeeId);
    }

    // Admin: Filter attendance by date range
    @GetMapping("/employee/{employeeId}/range")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Attendance> getAttendanceByDateRange(
            @PathVariable Long employeeId,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate) {

        return attendanceService.getAttendanceByDateRange(
                employeeId, startDate, endDate
        );
    }

    // Admin: Mark attendance
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasRole('ADMIN')")
    public Attendance markAttendance(
            @RequestBody Attendance attendance) {

        return attendanceService.markAttendance(attendance);
    }

    // Admin: Delete attendance
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteAttendance(@PathVariable Long id) {
        attendanceService.deleteAttendance(id);
    }

    // Employee: View only their own attendance
    @GetMapping("/my")
    @PreAuthorize("hasRole('EMPLOYEE')")
    public List<Attendance> getMyAttendance(
            Authentication authentication) {

        String email = authentication.getName();

        Long employeeId = employeeService
                .getEmployeeByEmail(email)
                .getId();

        return attendanceService.getAttendanceByEmployee(employeeId);
    }
}
