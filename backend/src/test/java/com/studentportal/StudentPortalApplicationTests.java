package com.studentportal;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class StudentPortalApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void loginValidAndInvalid() throws Exception {
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"admin123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.authenticated").value(true));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"wrong\"}"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.authenticated").value(false))
                .andExpect(jsonPath("$.message").value("Invalid username or password. Please try again."));
    }

    @Test
    void studentCrudAndValidationFlow() throws Exception {
        // Initial seeded 5 students
        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(5)))
                .andExpect(jsonPath("$[0].name").value("Arun Kumar"));

        // Validation failure when name is blank
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"\",\"email\":\"priya.d@psna.edu\",\"department\":\"CSE\",\"year\":\"II\"}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.name").value("Name is required"));

        // Create student
        String createdJson = mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Priya Dharshini\",\"email\":\"priya.d@psna.edu\",\"department\":\"CSE\",\"year\":\"II\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Priya Dharshini"))
                .andReturn()
                .getResponse()
                .getContentAsString();

        Long newId = com.fasterxml.jackson.databind.json.JsonMapper.builder().build()
                .readTree(createdJson).get("id").asLong();

        // Update student
        mockMvc.perform(put("/api/students/" + newId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Priya Dharshini\",\"email\":\"priya.d@psna.edu\",\"department\":\"CSE\",\"year\":\"III\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.year").value("III"));

        // Delete student
        mockMvc.perform(delete("/api/students/" + newId))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/students/" + newId))
                .andExpect(status().isNotFound());
    }
}
