import { Injectable } from '@nestjs/common';
import { google } from 'googleapis';

@Injectable()
export class GoogleSheetService {
  private sheets;

  constructor() {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.client_email,
        private_key: process.env.private_key?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    this.sheets = google.sheets({ version: 'v4', auth });
  }

  async appendData(email: string, phoneNumber: string) {
    const spreadsheetId = process.env.spreadsheet_id;

    await this.sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "'Trang tính1'!A:C",
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [
          [
            email,
            phoneNumber,
            this.convertDateToVietnameseTimezone(new Date()),
          ],
        ],
      },
    });
  }

  // Helper function
  convertDateToVietnameseTimezone = (date: Date): string => {
    const parts = new Intl.DateTimeFormat('vi-VN', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(date);

    const getPart = (type: Intl.DateTimeFormatPartTypes) =>
      parts.find((part) => part.type === type)?.value ?? '';

    return `${getPart('day')}/${getPart('month')}/${getPart('year')} ${getPart('hour')}:${getPart('minute')}:${getPart('second')}`;
  };
}
