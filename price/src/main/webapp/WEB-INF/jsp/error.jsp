<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<%@ page isErrorPage="true" import="java.io.*" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Error Page</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 40px;
            background-color: #f5f5f5;
        }
        .error-container {
            background-color: white;
            border: 1px solid #ddd;
            border-radius: 8px;
            padding: 20px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .error-title {
            color: #d32f2f;
            font-size: 24px;
            margin-bottom: 20px;
        }
        .error-section {
            margin: 20px 0;
            padding: 15px;
            background-color: #fff3e0;
            border-left: 4px solid #ff9800;
        }
        .error-section h3 {
            margin-top: 0;
            color: #e65100;
        }
        pre {
            background-color: #f5f5f5;
            padding: 10px;
            border-radius: 4px;
            overflow-x: auto;
            white-space: pre-wrap;
            word-wrap: break-word;
        }
        .back-link {
            display: inline-block;
            margin-top: 20px;
            padding: 10px 20px;
            background-color: #2196f3;
            color: white;
            text-decoration: none;
            border-radius: 4px;
        }
        .back-link:hover {
            background-color: #1976d2;
        }
    </style>
</head>
<body>
    <div class="error-container">
        <h1 class="error-title">Error Occurred</h1>

        <div class="error-section">
            <h3>Status Code</h3>
            <c:if test="${not empty request.getAttribute('javax.servlet.error.status_code')}">
                <p><strong>${request.getAttribute('javax.servlet.error.status_code')}</strong></p>
            </c:if>
        </div>

        <div class="error-section">
            <h3>Error Type</h3>
            <c:if test="${not empty request.getAttribute('javax.servlet.error.exception_type')}">
                <p>${request.getAttribute('javax.servlet.error.exception_type')}</p>
            </c:if>
        </div>

        <div class="error-section">
            <h3>Error Message</h3>
            <c:if test="${not empty request.getAttribute('javax.servlet.error.message')}">
                <p><strong>${request.getAttribute('javax.servlet.error.message')}</strong></p>
            </c:if>
        </div>

        <div class="error-section">
            <h3>Request URI</h3>
            <c:if test="${not empty request.getAttribute('javax.servlet.error.request_uri')}">
                <p><code>${request.getAttribute('javax.servlet.error.request_uri')}</code></p>
            </c:if>
        </div>

        <div class="error-section">
            <h3>Servlet Name</h3>
            <c:if test="${not empty request.getAttribute('javax.servlet.error.servlet_name')}">
                <p>${request.getAttribute('javax.servlet.error.servlet_name')}</p>
            </c:if>
        </div>

        <c:if test="${not empty exception}">
            <div class="error-section">
                <h3>Exception Stack Trace</h3>
                <pre>
<c:forEach var="element" items="${exception.stackTrace}">
    at ${element.className}.${element.methodName}(${element.fileName}:${element.lineNumber})
</c:forEach>
                </pre>
            </div>

            <div class="error-section">
                <h3>Root Cause</h3>
                <%
                    Throwable rootCause = exception.getCause();
                    while (rootCause != null && rootCause.getCause() != null) {
                        rootCause = rootCause.getCause();
                    }
                    if (rootCause != null) {
                %>
                <p><strong><%= rootCause.getClass().getName() %>: <%= rootCause.getMessage() %></strong></p>
                <pre>
<%
                    StackTraceElement[] rootTrace = rootCause.getStackTrace();
                    for (StackTraceElement element : rootTrace) {
%>
    at <%= element.getClassName() %>.<%= element.getMethodName() %>(<%= element.getFileName() %>:<%= element.getLineNumber() %>)
<%
                    }
%>
                </pre>
                <%
                    } else {
                %>
                <p>No root cause available</p>
                <%
                    }
                %>
            </div>
        </c:if>
    </div>

    <a href="/" class="back-link">Return to Home</a>
</body>
</html>
