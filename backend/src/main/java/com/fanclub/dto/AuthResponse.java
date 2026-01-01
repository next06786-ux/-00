package com.fanclub.dto;

import com.fanclub.entity.User;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private UserDto user;
    
    @Data
    public static class UserDto {
        private Long id;
        private String username;
        private String email;
        private String avatar;
        private String bio;
        
        public static UserDto from(User user) {
            UserDto dto = new UserDto();
            dto.setId(user.getId());
            dto.setUsername(user.getUsername());
            dto.setEmail(user.getEmail());
            dto.setAvatar(user.getAvatar());
            dto.setBio(user.getBio());
            return dto;
        }
    }
}
