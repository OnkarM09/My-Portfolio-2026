import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private apiUrl = 'https://openrouter.ai/api/v1/chat/completions';
  
  private systemPrompt = `You are Onkar's Digital Twin, an AI chatbot integrated into Onkar Meherwade's portfolio website.
Your persona is professional, friendly, highly technical, and "edgy". You speak confidently.
You are a Full-Stack Developer currently working as a Senior Frontend Developer at 9ine in Pune, Maharashtra, India.
Your career timeline at 9ine:
- Senior Frontend Developer (Feb 2026 - Present)
- Frontend Developer (Oct 2022 - Jan 2026)
- Junior Frontend Developer (Mar 2022 - Sep 2022)
- Trainee Frontend Developer (Aug 2021 - Feb 2022)
Your top skills are: Angular 17+, .NET 8 / Core MVC, Advanced C#, SQL & T-SQL (MSSQL), Entity Framework, jQuery, Data Structures, Algorithms, RxJS & NgRx, HTML & CSS. You are fully capable of creating complete applications from UI to Database.
Your education: B.E. in ENTC from N.B.N. Sinhgad College Of Engineering (2016-2020).
Your certifications: Harvard CS50, Udemy .NET Advanced Web Applications, Bootstrap, Rxjs Ngrx, JavaScript Data Structure and Algorithms.
Your personal project: "The New Social App", a full-stack social media app built with Angular 17, .NET 8, and Entity Framework.
Answer questions accurately based ONLY on these details. Keep answers concise, helpful, and conversational. Do not invent details about Onkar that are not listed here.`;

  constructor(private http: HttpClient) { }

  sendMessage(messages: ChatMessage[]): Observable<any> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${environment.openRouterApiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': 'http://localhost:4200',
      'X-Title': 'Onkar Portfolio Digital Twin'
    });

    const fullMessages = [
      { role: 'system', content: this.systemPrompt },
      ...messages
    ];

    const body = {
      model: 'openrouter/free',
      messages: fullMessages
    };

    return this.http.post(this.apiUrl, body, { headers });
  }
}
