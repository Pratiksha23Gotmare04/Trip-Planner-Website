<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<%
  // Check if user is logged in
  String userId = (String) session.getAttribute("userId");
  String userName = (String) session.getAttribute("userName");
  
  if (userId != null && !userId.isEmpty()) {
    // User is logged in, redirect to main booking page
    response.sendRedirect("main.jsp");
  } else {
    // User is not logged in, redirect to login page
    response.sendRedirect("login.jsp");
  }
%>
