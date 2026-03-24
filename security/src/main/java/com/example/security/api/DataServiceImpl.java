package com.example.security.api;

import com.example.security.api.utils.PageResponse;
import com.example.security.api.utils.PageResponseMapper;
import com.example.security.user.User;
import com.example.security.user.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DataServiceImpl implements DataService {

    private final UserRepository userRepository;

    @Override
    public PageResponse<UserDTO> listUsers(int page, int size) {
        Pageable pageable = preparePageable(page, size);
        return PageResponseMapper.fromSpring(userRepository.findAllByIsEnabledTrue(pageable).map(this::userToDTO));
    }

    @Override
    public PageResponse<UserDTO> findUsers(String value, int page, int size) {
        Pageable pageable = preparePageable(page, size);
        return PageResponseMapper.fromSpring(
                userRepository.findByIsEnabledTrueAndEmailContainingIgnoreCaseOrIsEnabledTrueAndFirstNameContainingIgnoreCaseOrIsEnabledTrueAndLastNameContainingIgnoreCase(value, value, value, pageable).map(this::userToDTO)
        );
    }

    private Pageable preparePageable(int page, int size) {
        return PageRequest.of(page, size, Sort.by("lastName").ascending());
    }

    private UserDTO userToDTO(User user) {
        return new UserDTO(
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getRole().toString()
        );
    }

}
