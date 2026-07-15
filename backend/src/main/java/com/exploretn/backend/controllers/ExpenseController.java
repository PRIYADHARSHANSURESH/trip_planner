package com.exploretn.backend.controllers;

import com.exploretn.backend.models.Expense;
import com.exploretn.backend.repositories.ExpenseRepository;
import com.exploretn.backend.services.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    @Autowired
    private ExpenseRepository expenseRepository;

    private String getLoggedInUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !(auth.getPrincipal() instanceof UserDetailsImpl)) {
            throw new RuntimeException("User is not authenticated");
        }
        UserDetailsImpl userDetails = (UserDetailsImpl) auth.getPrincipal();
        return userDetails.getId();
    }

    @GetMapping
    public List<Expense> getMyExpenses() {
        return expenseRepository.findByUserId(getLoggedInUserId());
    }

    @PostMapping
    public Expense createExpense(@RequestBody Expense expense) {
        expense.setUserId(getLoggedInUserId());
        return expenseRepository.save(expense);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteExpense(@PathVariable String id) {
        Expense expense = expenseRepository.findById(id).orElse(null);
        if (expense == null) {
            return ResponseEntity.notFound().build();
        }

        if (!expense.getUserId().equals(getLoggedInUserId())) {
            return ResponseEntity.badRequest().body("Unauthorized deletion");
        }

        expenseRepository.delete(expense);
        return ResponseEntity.ok("Expense record deleted successfully");
    }
}
