import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Param,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { promises } from 'dns';
import * as mysql from 'mysql2';

require('dotenv').config();

const db = mysql
  .createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_DATABASE,
  })
  .promise();

@Controller('catatan')
export class CatatanController {
  @Get()
  async getCatatan(): Promise<any> {
    const [result] = await db.query('select * from catatan');
    return result;
  }

  @Post()
  async addCatatan(@Body() body: { judul: string; isi: string }): Promise<any> {
    try {
      const [result] = await db.query(
        'insert into catatan(judul, isi) values(?,?)',
        [body.judul, body.isi],
      );

      return {
        message: 'data berhasil ditambahkan',
        result,
      };
    } catch (err) {
      return {
        message: 'data tidak berhasil ditambahkan',
        error: err,
      };
    }
  }

  @Patch('/:id')
  async updateCatatan(
    @Param('id') id: number,
    @Body() body: { judul: string; isi: string },
  ): Promise<any> {
    try {
      const field: string[] = [];
      const value: any[] = [];

      if (body.judul) {
        field.push(`judul=?`);
        value.push(body.judul);
      }

      if (body.isi) {
        field.push(`isi=?`);
        value.push(body.isi);
      }

      if (field.length === 0) {
        throw new HttpException(
          { message: 'data tidak ada yang ditambahkan' },
          HttpStatus.BAD_REQUEST,
        );
      }

      value.push(id);

      const [result]: any = await db.query(
        `update catatan set ${field.join(', ')} where id=?`,
        value,
      );

      if (result.affectedRows === 0) {
        throw new HttpException(
          { message: 'data tidak ditemukan' },
          HttpStatus.NOT_FOUND,
        );
      }

      return {
        message: 'Data berhasil diupdate',
        result,
      };
    } catch (err) {
      return { message: 'error bro', error: err };
    }
  }

  @Delete('/:id')
  async deleteCatatan(@Param('id') id: number): Promise<any> {
    try {
      const [result]: any = await db.query(
        'delete from catatan where id = ?',
        id,
      );

      if (result.affectedRows === 0) {
        throw new HttpException(
          { message: 'data tidak ditemukan' },
          HttpStatus.NOT_FOUND,
        );
      }

      return {
        message: 'data berhasil dihapus',
      };
    } catch (err) {
      return { message: 'data tidak berhasil dihapus', error: err };
    }
  }
}
