
package com.employee.service;

import com.employee.entity.Attendance;
import com.employee.entity.Employee;
import com.employee.repository.AttendanceRepository;
import com.employee.repository.EmployeeRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    public AttendanceService(
            AttendanceRepository attendanceRepository,
            EmployeeRepository employeeRepository) {

        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
    }

    // Get all attendance records with employee details
    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAllWithEmployee();
    }

    // Get attendance by employee
    public List<Attendance> getAttendanceByEmployee(Long employeeId) {

        if (!employeeRepository.existsById(employeeId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Employee not found"
            );
        }

        return attendanceRepository.findByEmployeeIdWithEmployee(employeeId);
    }

    // Get attendance by employee and date range
    public List<Attendance> getAttendanceByDateRange(
            Long employeeId,
            LocalDate startDate,
            LocalDate endDate) {

        if (!employeeRepository.existsById(employeeId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Employee not found"
            );
        }

        if (startDate == null || endDate == null
                || startDate.isAfter(endDate)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid attendance date range"
            );
        }

        return attendanceRepository
                .findByEmployeeIdAndAttendanceDateBetween(
                        employeeId, startDate, endDate
                );
    }

    // Mark employee attendance
    @Transactional
    public Attendance markAttendance(Attendance attendance) {

        if (attendance.getEmployee() == null
                || attendance.getEmployee().getId() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Employee ID is required"
            );
        }

        Long employeeId = attendance.getEmployee().getId();

        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Employee not found"
                        ));

        if (attendance.getAttendanceDate() == null
                || attendance.getStatus() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Attendance date and status are required"
            );
        }

        if (attendanceRepository.existsByEmployeeIdAndAttendanceDate(
                employeeId, attendance.getAttendanceDate())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Attendance already marked for this date"
            );
        }

        attendance.setId(null);
        attendance.setEmployee(employee);

        return attendanceRepository.save(attendance);
    }

    // Delete attendance
    public void deleteAttendance(Long id) {

        if (!attendanceRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Attendance record not found"
            );
        }

        attendanceRepository.deleteById(id);
    }
}
