// Helper: Validate email format with a simple regular expression
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Helper: Validate Spotify URL format
function isValidSpotifyUrl(url) {
  return /^(https?:\/\/)?(open\.)?spotify\.com\/track\/[a-zA-Z0-9]+/.test(url.trim());
}

// Show a message in the result area with optional status styling
function updateResult(message, status = 'info') {
  const resultArea = document.getElementById('resultArea');
  if (!resultArea) {
    return;
  }
  resultArea.innerHTML = `<p class="${status === 'error' ? 'result-error' : status === 'success' ? 'result-success' : ''}">${message}</p>`;
}

// Demo credentials for the internship task
const demoCredentials = {
  email: 'intern@example.com',
  username: 'internuser',
  password: 'Intern2026',
};

// Page-specific login logic
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');

  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    if (!emailValue || !passwordValue) {
      alert('Please fill in both Email/Username and Password.');
      return;
    }

    if (emailValue.includes('@') && !isValidEmail(emailValue)) {
      alert('Please enter a valid email address.');
      return;
    }

    if (passwordValue.length < 8) {
      alert('Password must be at least 8 characters long.');
      return;
    }

    if (!/[A-Z]/.test(passwordValue) || !/[0-9]/.test(passwordValue)) {
      alert('Password should include at least one uppercase letter and one number.');
      return;
    }

    const isEmailMatch = emailValue === demoCredentials.email;
    const isUsernameMatch = emailValue === demoCredentials.username;
    const isPasswordMatch = passwordValue === demoCredentials.password;

    if ((isEmailMatch || isUsernameMatch) && isPasswordMatch) {
      alert('Login successful! Redirecting you to the downloader page.');
      loginForm.reset();
      window.location.href = 'downloader.html';
      return;
    } else {
      alert('Invalid login credentials. Please use the demo email/username and password.');
    }
  });
}

// Page-specific downloader logic
const downloadButton = document.getElementById('downloadButton');
if (downloadButton) {
  const spotifyUrlInput = document.getElementById('spotifyUrl');

  downloadButton.addEventListener('click', function () {
    const spotifyUrl = spotifyUrlInput.value.trim();

    if (!spotifyUrl) {
      alert('Please paste a Spotify track URL before clicking download.');
      updateResult('No Spotify URL provided.', 'error');
      return;
    }

    if (!isValidSpotifyUrl(spotifyUrl)) {
      alert('The link does not look like a valid Spotify track URL.');
      updateResult('Invalid Spotify link format.', 'error');
      return;
    }

    updateResult('Sending request to the Spotify downloader API...', 'info');

    // Replace these values with your actual RapidAPI endpoint and key.
    const rapidApiUrl = 'https://YOUR_RAPIDAPI_ENDPOINT_HERE';
    const rapidApiKey = 'YOUR_RAPIDAPI_KEY_HERE';
    const rapidApiHost = 'YOUR_RAPIDAPI_HOST_HERE';

    fetch(rapidApiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Key': rapidApiKey,
        'X-RapidAPI-Host': rapidApiHost,
      },
      body: JSON.stringify({
        url: spotifyUrl,
      }),
    })
      .then(function (response) {
        if (!response.ok) {
          throw new Error(`API error: ${response.status} ${response.statusText}`);
        }
        return response.json();
      })
      .then(function (data) {
        if (data && data.success) {
          alert('Song download request submitted successfully!');
          updateResult('Download link ready. Check the response data for the next step.', 'success');
        } else {
          const message = data.message || 'The Spotify downloader API returned an unexpected response.';
          alert(`Download failed: ${message}`);
          updateResult(message, 'error');
        }
      })
      .catch(function (error) {
        alert(`Unable to complete the request: ${error.message}`);
        updateResult('Failed to connect to the API. Check your RapidAPI settings and network.', 'error');
        console.error('Spotify downloader error:', error);
      });
  });
}
