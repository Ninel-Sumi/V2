import {
  Controller,
  Get,
  Post,
  Body,
  UseInterceptors,
  UploadedFile,
  Res,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ApiTags } from '@nestjs/swagger';
import { PedidosService } from './pedidos.service.js';
import { CreatePedidoDto } from './dto/create-pedido.dto.js';

@ApiTags('pedidos')
@Controller()
export class PedidosController {
  constructor(private readonly pedidosService: PedidosService) {}

  @Post('pedidos')
  @UseInterceptors(
    FileInterceptor('comprobante', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          cb(null, `${Date.now()}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  create(
    @Body() createPedidoDto: CreatePedidoDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const comprobante = file ? file.filename : null;
    return this.pedidosService.create(createPedidoDto, comprobante);
  }

  @Get('pedidos')
  findAll() {
    return this.pedidosService.findAll();
  }

  @Get('reporte-pedidos')
  getReport(@Res() res: any) {
    return this.pedidosService.generatePdfReport(res);
  }

  @Post('factura-reserva-pdf')
  getFacturaReservaPdf(@Body() body: any, @Res() res: any) {
    return this.pedidosService.generateReservationInvoicePdf(body, res);
  }

  @Get('estadisticas-productos')
  getStatistics() {
    return this.pedidosService.getStatistics();
  }
}
