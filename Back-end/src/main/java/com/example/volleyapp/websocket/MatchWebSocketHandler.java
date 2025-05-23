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
    private final ObjectMapper objectMapper;

    public MatchWebSocketHandler(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        sessions.add(session);
        System.out.println("Client connecté : " + session.getId());
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) throws Exception {
        sessions.remove(session);
        System.out.println("Client déconnecté : " + session.getId());
    }

    public void broadcast(String type, Object data) {
        try {
            String payload = objectMapper.writeValueAsString(new WebSocketMessage(type, data));
            System.out.println("Broadcast message : " + payload);
            synchronized (sessions) {
                for (WebSocketSession session : sessions) {
                    if (session.isOpen()) {
                        System.out.println("Envoi du message au client : " + session.getId());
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
        public String event;
        public Object data;

        public WebSocketMessage(String event, Object data) {
            this.event = event;
            this.data = data;
        }
    }


}
