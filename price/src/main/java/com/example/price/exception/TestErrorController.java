package com.example.price.exception;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class TestErrorController {

    @GetMapping("/test/nullpointer")
    public String testNullPointer() {
        throw new NullPointerException("这是一个测试空指针异常");
    }

    @GetMapping("/test/illegalargument")
    public String testIllegalArgumentException() {
        throw new IllegalArgumentException("这是一个测试非法参数异常");
    }

    @GetMapping("/test/runtime")
    public String testRuntimeException() {
        throw new RuntimeException("这是一个测试运行时异常");
    }

    @GetMapping("/test/arithmetic")
    public String testArithmeticException() {
        int result = 10 / 0;
        return "success";
    }
}
