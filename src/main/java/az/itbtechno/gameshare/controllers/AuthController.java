package az.itbtechno.gameshare.controllers;


import az.itbtechno.gameshare.dtos.auth.RegisterDto;
import az.itbtechno.gameshare.services.UserService;
import az.itbtechno.gameshare.services.impls.UserServiceImpl;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

@Controller
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/login")
    public String login(){
        return "auth/login.html";
    }

    @GetMapping("/register")
    public String register(Model model){
        model.addAttribute("registerDto",new RegisterDto());
        return "auth/register.html";
    }

    @PostMapping("/register")
    public String registerUser(@Valid RegisterDto registerDto, BindingResult result, Model model){

        if (result.hasErrors()){
            return "auth/register.html";
        }

        model.addAttribute("registerDto",registerDto);

        userService.register(registerDto);
        return "redirect:/login";
    }
}
