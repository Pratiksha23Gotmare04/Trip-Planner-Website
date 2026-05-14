<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%
  String action = request.getParameter("action");
  String email = request.getParameter("email");
  String password = request.getParameter("password");
  String fullName = request.getParameter("fullName");
  String phone = request.getParameter("phone");
  String confirmPassword = request.getParameter("confirmPassword");

  // Demo credentials storage (in production, use a database)
  // Note: In production, hash passwords with bcrypt or similar
  
  if ("login".equals(action)) {
    // Simple demo login validation
    if ("demo@anavrin.com".equals(email) && "demo123".equals(password)) {
      // Set session variables
      session.setAttribute("userId", "demo-user-001");
      session.setAttribute("userName", "Demo User");
      session.setAttribute("userEmail", email);
      
      // Redirect to main page
      response.sendRedirect("main.jsp");
    } else {
      // Invalid credentials
      response.sendRedirect("login.jsp?error=Invalid email or password");
    }
  } 
  else if ("register".equals(action)) {
    // Validate registration form
    if (email == null || email.trim().isEmpty()) {
      response.sendRedirect("register.jsp?error=Email is required");
      return;
    }
    
    if (fullName == null || fullName.trim().isEmpty()) {
      response.sendRedirect("register.jsp?error=Full name is required");
      return;
    }
    
    if (password == null || password.length() < 6) {
      response.sendRedirect("register.jsp?error=Password must be at least 6 characters");
      return;
    }
    
    if (!password.equals(confirmPassword)) {
      response.sendRedirect("register.jsp?error=Passwords do not match");
      return;
    }
    
    // In production, check if email already exists in database
    // For this demo, auto-register the user
    
    // Set session variables
    String userId = "user-" + System.currentTimeMillis();
    session.setAttribute("userId", userId);
    session.setAttribute("userName", fullName);
    session.setAttribute("userEmail", email);
    session.setAttribute("userPhone", phone);
    
    // Redirect to main page
    response.sendRedirect("main.jsp");
  } 
  else {
    response.sendRedirect("login.jsp");
  }
%>
