package com.example.RemoteHireApplication.Repository;


import com.example.RemoteHireApplication.Modal.Job;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobRepository extends JpaRepository<Job, Long> {
}

