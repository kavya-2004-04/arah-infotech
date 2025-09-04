document.addEventListener('DOMContentLoaded', () => {
    const jobForm = document.getElementById("jobForm");
    const jobList = document.getElementById("jobList");
    const noJobsMessage = document.getElementById("noJobsMessage");
    const logoutBtn = document.getElementById('logoutBtn');
    const submitBtn = jobForm.querySelector('button[type="submit"]'); // <-- ADDON 1: Get the submit button

    let editIndex = -1; // -1 means we're not editing

    function loadJobs() {
        const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
        jobList.innerHTML = ""; // Clear the list first

        if (jobs.length === 0) {
            noJobsMessage.style.display = "block";
        } else {
            noJobsMessage.style.display = "none";
            jobs.forEach((job, i) => {
                const li = document.createElement("li");
                
                li.innerHTML = `
                    <div class="job-info">
                        <h5 class="job-title">${job.title} <span class="job-location text-muted">(${job.location})</span></h5>
                        <p class="job-detail"><strong>Experience:</strong> ${job.experience}</p>
                        <p class="job-detail"><strong>Skills:</strong> ${job.skills}</p>
                        <p class="job-description text-muted">${job.job_description}</p>
                    </div>
                    <div class="job-actions">
                        <button onclick="editJob(${i})" class="btn btn-secondary btn-sm edit-btn">Edit</button>
                        <button onclick="deleteJob(${i})" class="btn btn-danger btn-sm delete-btn">Remove</button>
                    </div>
                `;
                jobList.appendChild(li);
            });
        }
    }

    window.deleteJob = function(index) {
        if (confirm('Are you sure you want to remove this job?')) {
            const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
            jobs.splice(index, 1);
            localStorage.setItem("jobs", JSON.stringify(jobs));
            loadJobs();
        }
    }

    window.editJob = function(index) {
        const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
        const job = jobs[index];
        document.getElementById("title").value = job.title;
        document.getElementById("location").value = job.location;
        document.getElementById("experience").value = job.experience;
        document.getElementById("skills").value = job.skills;
        document.getElementById("job_description").value = job.job_description;
        
        jobForm.scrollIntoView({ behavior: 'smooth' });
        
        editIndex = index;
        
        submitBtn.textContent = 'Update Job'; // <-- ADDON 2: Change button text to "Update Job"
    }

    jobForm.addEventListener("submit", e => {
        e.preventDefault();
        const job = {
            title: document.getElementById("title").value,
            location: document.getElementById("location").value,
            experience: document.getElementById("experience").value,
            skills: document.getElementById("skills").value,
            job_description: document.getElementById("job_description").value
        };

        const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

        if (editIndex === -1) {
            jobs.push(job);
        } else {
            jobs[editIndex] = job;
            editIndex = -1; 
        }

        localStorage.setItem("jobs", JSON.stringify(jobs));
        jobForm.reset();
        submitBtn.textContent = 'Add Job'; // <-- ADDON 3: Change button text back to "Add Job"
        loadJobs();
    });
    
    if(logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Logout successful!');
            window.location.href = '../index.html'; 
        });
    }

    loadJobs();
});