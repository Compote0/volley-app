package com.example.volleyapp.websocket;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.*;
import org.springframework.web.socket.handler.TextWebSocketHandler;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

@Component
public class MatchWebSocketHandler extends TextWebSocketHandler {

    private final Set<WebSocketSession> sessions = Collections.synchronizedSet(new HashSet<>());
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        sessions.add(session);
        System.out.println("Client connecté : " + session.getId());
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
        sessions.remove(session);
        System.out.println("Client déconnecté : " + session.getId());
    }

    public void broadcast(String type, Object data) {
        try {
            String payload = objectMapper.writeValueAsString(
                    new WebSocketMessage(type, data)
            );
            synchronized (sessions) {
                for (WebSocketSession session : sessions) {
                    if (session.isOpen()) {
                        session.sendMessage(new TextMessage(payload));
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }


    // classe interne pour structurer les messages WebSocket
    private static class WebSocketMessage {
        public String type;
        public Object data;

        public WebSocketMessage(String type, Object data) {
            this.type = type;
            this.data = data;
        }
    }


}
