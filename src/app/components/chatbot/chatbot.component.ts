import { Component, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService, ChatMessage } from '../../services/chat.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.scss'
})
export class ChatbotComponent implements AfterViewChecked {
  @ViewChild('chatContainer') private chatContainer!: ElementRef;
  
  isOpen = false;
  messages: ChatMessage[] = [
    { role: 'assistant', content: 'Hi! I am Onkar\'s Digital Twin. Ask me anything about his career, skills, or experience!' }
  ];
  userInput = '';
  isLoading = false;

  constructor(private chatService: ChatService) {}

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  toggleChat() {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      setTimeout(() => this.scrollToBottom(), 100);
    }
  }

  sendMessage() {
    if (!this.userInput.trim() || this.isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: this.userInput };
    this.messages.push(userMessage);
    const messagesToSend = [...this.messages]; // Copy current conversation state
    this.userInput = '';
    this.isLoading = true;

    this.chatService.sendMessage(messagesToSend).subscribe({
      next: (response) => {
        const aiMessageContent = response.choices?.[0]?.message?.content || 'I encountered an error. Please try again later.';
        this.messages.push({ role: 'assistant', content: aiMessageContent });
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching from OpenRouter:', err);
        this.messages.push({ role: 'assistant', content: 'Oops! I am having trouble connecting right now. Please try again later.' });
        this.isLoading = false;
      }
    });
  }

  private scrollToBottom(): void {
    try {
      if (this.chatContainer) {
        this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
      }
    } catch(err) { }
  }
}
