import React, { useContext, useState, useEffect,useRef,useLayoutEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ChatScreen() {
    const [chatId, setChatId] = useState(null);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState([]);
    const messagesEndRef = useRef(null);

    const navigate = useNavigate();
    useEffect(() => {
        axios.get('http://localhost:5000/chat/checkChatToken')
            .then(res => {
                if (res.data.email !== undefined) {
                    setChatId(res.data.email)
                }
                else {
                    window.location = "/school";
                }
            })
            .catch((error) => {
                console.log(error);
            });


    }, []);
    useLayoutEffect(() => {
        function getMessages() {
            axios.get('http://localhost:5000/message/chatMessages/' + chatId)
                .then(res => {
                    console.log(res.data);
                    if (res.data.length > 0) {
                        setMessages(res.data);
                        
                        console.log("Chat is " + messages);
                    }
                })
                .catch((error) => {
                    console.log(error);
                });
        }
        if (chatId !== null) {
            getMessages();
        }
    });
    
    const sendMessage = () => {
        const formData = new FormData()
        formData.append('chatId', chatId);
        formData.append('senderEmail', chatId);
        formData.append('message', message);
        axios.post('http://localhost:5000/message/addMessage', formData)
            .then(res => {
                setMessage('');
                axios.get('http://localhost:5000/message/chatMessages/' + chatId)
                    .then(res => {
                        console.log(res.data);
                        if (res.data.length > 0) {
                            setMessages(res.data);
                            console.log("Chat is " + messages);
                           
                        }
                    })
                    .catch((error) => {
                        console.log(error);
                    });
            })
            .catch(res => console.log(res.data));
    }
    useEffect(() => {
        
        const scrollToBottom = () => {
            messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight;
        };
        
        //with smooth-scroll
        const scrollToBottomWithSmoothScroll = () => {
            messagesEndRef.current.scrollTo({
            top: messagesEndRef.current.scrollHeight,
            behavior: 'smooth',
          })
        }
        
        // scrollToBottom();
        scrollToBottomWithSmoothScroll();
    }, [messages]);
    // without smooth-scroll

    return (
        <div>
        
            <div class="container d-flex justify-content-center"  >
                <div class="card mt-5" style={{
                     width: 300,
                    border: 'none',
                    borderRadius: 15,
                }}>
                    <div class="d-flex flex-row justify-content-between p-3 adiv text-white" style={{ 
                    backgroundColor:'#04CB28',
                    borderRadius: 15,
            // border-bottom-right-radius: 0;
            // border-bottom-left-radius: 0;
                    fontSize: 12,
                    height: 46,
                        
                    }}>
                        <span class="pb-3">Live chat</span>
                    </div>
                    <div ref={messagesEndRef} style={{
                        height: 400,
                        overflow: 'scroll',

                    }}>
                        {messages.map((message, key) => (
                            <div >
                                {message.senderEmail === chatId && (
                                    <div class="d-flex flex-row p-3" style={{
                                        padding: 15,
                                        backgroundColor: "#ECECEC",
                                        alignSelf: "flex-end",
                                        borderRadius: 20,
                                        marginRight: 15,
                                        marginBottom: 20,
                                        maxWidth: "80%",
                                        position: "relative",
                                    }}>
                                        <span style={{
                                            fontSize: 10
                                        }}>
                                            Me:
                                        </span>
                                        <p style={{
                                            color: "black",
                                            fontWeight: "500",
                                            marginLeft: 10,
                                            fontSize: 10,
                                        }}>
                                            {message.message}
                                        </p>

                                    </div>
                                )}
                                {message.senderEmail !== chatId && (
                                    <div class="d-flex flex-row p-3" style={{
                                        padding: 15,
                                        backgroundColor: "#098293d9",
                                        alignSelf: "flex-start",
                                        borderRadius: 20,
                                        marginRight: 15,
                                        marginBottom: 20,
                                        maxWidth: "80%",
                                        position: "relative",
                                    }}>
                                        <span style={{
                                            fontSize: 10,
                                            color: "white",
                                        }}>
                                            Admin:
                                        </span>
                                        <p style={{
                                            color: "white",
                                            fontWeight: "500",
                                            marginLeft: 10,
                                            marginBottom: 15,
                                            fontSize: 10,
                                        }}>{message.message}</p>



                                    </div>
                                )}


                            </div>
                        ))}
                    </div>
                    <hr />
                    <div class="form-group px-3">
                        <div className="row">
                            <div className="col-7">
                                
                                <textarea onChange={e => setMessage(e.target.value)} value={message} class="form-control" rows="3" placeholder="Type your message"></textarea>
                            </div>
                            <div className="col-4">
                                <button className="btn btn-info btn-sm" onClick={sendMessage}>
                                    Send
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
