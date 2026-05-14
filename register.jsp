<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%
  String userId = (String) session.getAttribute("userId");
  
  // If already logged in, redirect to main
  if (userId != null && !userId.isEmpty()) {
    response.sendRedirect("main.jsp");
  }
  
  String errorMsg = "";
  if (request.getParameter("error") != null) {
    errorMsg = request.getParameter("error");
  }
%>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ANAVRIN | Register</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    .animate-slideDown { animation: slideDown 0.6s ease-out; }
    .animate-fadeIn { animation: fadeIn 0.8s ease-out; }
    
    .gradient-text {
      background: linear-gradient(135deg, #4f46e5, #7c3aed);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .glass {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
  </style>
</head>
<body class="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 text-gray-800 flex items-center justify-center p-4">

  <div class="max-w-md w-full animate-slideDown">
    <!-- Logo / Header -->
    <div class="text-center mb-8">
      <div class="inline-flex items-center justify-center gap-2 mb-4">
        <div class="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold shadow-lg text-lg">
          ✈
        </div>
        <span class="font-bold text-2xl gradient-text">ANAVRIN</span>
      </div>
      <h1 class="text-3xl font-bold gradient-text mb-1">Join Us</h1>
      <p class="text-gray-600">Create your account to start booking</p>
    </div>

    <!-- Error Message -->
    <% if (!errorMsg.isEmpty()) { %>
      <div class="mb-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm animate-fadeIn">
        <%= errorMsg %>
      </div>
    <% } %>

    <!-- Registration Form -->
    <form method="POST" action="auth.jsp" class="glass rounded-3xl shadow-2xl p-8 border border-white/50 space-y-4 animate-fadeIn">
      <input type="hidden" name="action" value="register" />
      
      <div>
        <label class="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Full Name</label>
        <input type="text" name="fullName" placeholder="John Doe"
               class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none text-sm transition" 
               required />
      </div>

      <div>
        <label class="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Email</label>
        <input type="email" name="email" placeholder="your.email@example.com"
               class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none text-sm transition" 
               required />
      </div>

      <div>
        <label class="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Phone</label>
        <input type="tel" name="phone" placeholder="+91 9876543210"
               class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none text-sm transition" 
               required />
      </div>

      <div>
        <label class="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Password</label>
        <input type="password" name="password" placeholder="At least 6 characters"
               class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none text-sm transition" 
               required />
      </div>

      <div>
        <label class="block text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Confirm Password</label>
        <input type="password" name="confirmPassword" placeholder="Confirm your password"
               class="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none text-sm transition" 
               required />
      </div>

      <button type="submit" 
              class="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-bold hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition duration-300 mt-6">
        Create Account
      </button>
    </form>

    <!-- Login Link -->
    <div class="mt-6 text-center">
      <p class="text-gray-600 text-sm">
        Already have an account? 
        <a href="login.jsp" class="text-indigo-600 font-semibold hover:text-indigo-700 transition">
          Sign in
        </a>
      </p>
    </div>

    <!-- Terms -->
    <div class="mt-6 text-center text-xs text-gray-500">
      <p>By registering, you agree to our Terms of Service and Privacy Policy</p>
    </div>
  </div>

</body>
</html>
