// Registration logic

let registerForm = document.getElementById('registerForm');
 function handleRegister()  {
   let username = document.getElementById('username').value;
   let email = document.getElementById('email').value;
   let password = document.getElementById('password').value;
    let bio = document.getElementById('bio').value;
    let hobbies = [];
    document.querySelectorAll('#hobbies input[type="checkbox"]:checked').forEach(function(checkbox) {
        hobbies.push(checkbox.value);
    });

   // Simple validation
   if (!username || !email || !password) {
     showToast('Please fill in all required fields');
     return;
   }
//    console.log(hobbies);

    let payload = {
        name: username,
        email: email,
        password: password,
        bio: bio,
        hobbies: hobbies,
        createdAt: new Date().toISOString()
    };
    console.log('Payload to send to backend:', payload);
    registerForm.addEventListener('submit',async (e) => {
        e.preventDefault();
        try {
            let response = await fetch('http://localhost:3000/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });         
            let data = await response.json();
            console.log('Response from backend:', data);
            showToast('Registration successful!');
        } catch (error) {
            showToast('Error during registration:', error);
        }
    
 });
}

// Login logic

let loginForm = document.getElementById('loginForm');
function handleLogin() {
    
    let email = loginForm.querySelector('input[type="email"]').value;
    let password = loginForm.querySelector('input[type="password"]').value;

    if (!email || !password) {
        showToast("Please enter both email & password ❌","error");
        return;
    }

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
            let response = await fetch(`http://localhost:3000/users`);
            let data = await response.json();
            // console.log('Login response:', data);
            let user = data.find(u => u.email === email && u.password === password);
            if (user) {
                showToast("Login successful 🚌");
                // Redirect to dashboard or home page
                // window.location.href = 'dashboard.html';
                setTimeout(()=>{
                  window.location.href = 'trips.html';
                },1200);
            } else {
                showToast("Invalid email or password ❌","error");
            }

            window.localStorage.setItem('loggedInUser', JSON.stringify(user));
            

        } catch (error) {
            showToast("Login error ❌","error");
        }
    });

}; 

function showToast(message, type="success"){
  const toast = document.getElementById("toast");

  if(type==="success") toast.style.background="#0F756D";
  if(type==="error") toast.style.background="#ef4444";

  toast.textContent = message;

  toast.classList.remove("translate-x-[120%]");
  toast.classList.add("translate-x-0");

  setTimeout(()=>{
    toast.classList.remove("translate-x-0");
    toast.classList.add("translate-x-[120%]");
  },2500);
}


// Log Out from trips.html

function logout(){
  localStorage.clear();
  window.location.href = "login.html";
}

