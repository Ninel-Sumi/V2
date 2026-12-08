import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Response } from 'express';
import { Pedido } from './entities/pedido.entity.js';
import { CreatePedidoDto } from './dto/create-pedido.dto.js';
import PDFDocument from 'pdfkit';

@Injectable()
export class PedidosService {
  constructor(
    @InjectRepository(Pedido)
    private repositorio: Repository<Pedido>,
  ) {}

  // POST /pedidos
  async create(dto: CreatePedidoDto, comprobante: string | null) {
    try {
      const sql = `
        INSERT INTO pedido (nombre, email, celular, producto, cantidad, paquete, comprobante, fecha)
        VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
      `;
      const result: any = await this.repositorio.query(sql, [
        dto.nombre,
        dto.email,
        dto.celular,
        dto.producto,
        Number(dto.cantidad),
        dto.paquete || null,
        comprobante,
      ]);
      return {
        mensaje: 'Pedido registrado correctamente 🧁🍭',
        id: result?.insertId,
      };
    } catch (error) {
      console.error('🔥 ERROR AL GUARDAR PEDIDO:', error);
      throw new InternalServerErrorException({ mensaje: 'Error al guardar pedido' });
    }
  }

  // GET /pedidos
  async findAll() {
    try {
      return await this.repositorio.query('SELECT * FROM pedido');
    } catch (error) {
      console.error('🔥 ERROR AL OBTENER PEDIDOS:', error);
      throw new InternalServerErrorException({ mensaje: 'Error al obtener pedidos' });
    }
  }

  // GET /reporte-pedidos (Requisito #7: Reporte en PDF)
  async generatePdfReport(res: Response) {
    try {
      const pedidos = await this.repositorio.query('SELECT * FROM pedido');
      const doc = new PDFDocument();

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename=reporte_pedidos.pdf');

      doc.pipe(res);

      doc.fontSize(18).text('REPORTE DE PEDIDOS - DULCES TENTACIONES', { align: 'center' });
      doc.moveDown();

      pedidos.forEach((p: any) => {
        doc.fontSize(12).text(`Cliente: ${p.nombre}`);
        doc.text(`Email: ${p.email}`);
        doc.text(`Celular: ${p.celular}`);
        doc.text(`Producto: ${p.producto}`);
        doc.text(`Cantidad: ${p.cantidad}`);
        doc.text(`Paquete: ${p.paquete || 'Ninguno'}`);
        doc.moveDown(0.5);
      });

      doc.end();
    } catch (error) {
      console.error('🔥 ERROR AL GENERAR PDF:', error);
      throw new InternalServerErrorException('Error al generar reporte');
    }
  }

  // POST /factura-reserva-pdf (Emite factura/comprobante de la reserva en PDF)
  async generateReservationInvoicePdf(data: any, res: Response) {
    try {
      const doc = new PDFDocument({ margin: 40, size: 'A4' });

      const filename = `factura_reserva_${data.id || Date.now()}.pdf`;
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=${filename}`);

      doc.pipe(res);

      const primaryColor = '#D47A88';
      const secondaryColor = '#C58B5C';
      const darkColor = '#2E1F27';
      const grayColor = '#7E6C74';
      const lightBg = '#FAF7F2';

      // Cabecera decorativa
      doc.rect(40, 40, 515, 75).fill(lightBg);

      doc.fillColor(primaryColor).fontSize(20).font('Helvetica-Bold')
        .text('DULCES TENTACIONES', 55, 52);
      doc.fillColor(grayColor).fontSize(9).font('Helvetica')
        .text('Pastelería & Repostería Artesanal | El Alto, Bolivia', 55, 76);
      doc.text('Calle 10 Candelaria #161, Villa Tunari | WhatsApp: +591 73730201', 55, 90);

      doc.fillColor(secondaryColor).fontSize(12).font('Helvetica-Bold')
        .text('FACTURA DE RESERVA', 320, 54, { align: 'right', width: 220 });
      doc.fillColor(darkColor).fontSize(10).font('Helvetica')
        .text(`N° DT-${String(data.id || Math.floor(1000 + Math.random() * 9000)).padStart(5, '0')}`, 320, 70, { align: 'right', width: 220 });
      doc.fillColor(grayColor).fontSize(9)
        .text(`Fecha: ${data.fecha || new Date().toLocaleDateString('es-BO')}`, 320, 86, { align: 'right', width: 220 });

      // Datos del Cliente
      const clientY = 130;
      doc.rect(40, clientY, 515, 65).strokeColor('#EFE4DC').lineWidth(1).stroke();
      doc.fillColor(primaryColor).fontSize(10).font('Helvetica-Bold')
        .text('DATOS DEL CLIENTE', 55, clientY + 10);

      doc.fillColor(darkColor).fontSize(9).font('Helvetica')
        .text(`Cliente: ${data.nombre || 'N/A'}`, 55, clientY + 28);
      doc.text(`Email: ${data.email || 'N/A'}`, 55, clientY + 44);
      doc.text(`Celular / WhatsApp: ${data.celular || 'N/A'}`, 320, clientY + 28);
      doc.text(`Método de Pago: Transferencia QR (40% de anticipo)`, 320, clientY + 44);

      // Tabla de Productos Seleccionados
      const tableY = 215;
      doc.rect(40, tableY, 515, 24).fill(primaryColor);
      doc.fillColor('#FFFFFF').fontSize(9).font('Helvetica-Bold');
      doc.text('CANT.', 50, tableY + 7);
      doc.text('DESCRIPCIÓN DEL POSTRE / PAQUETE', 110, tableY + 7);
      doc.text('P. UNITARIO', 360, tableY + 7, { width: 90, align: 'right' });
      doc.text('SUBTOTAL', 460, tableY + 7, { width: 85, align: 'right' });

      let currentY = tableY + 24;
      const items = Array.isArray(data.items) && data.items.length > 0
        ? data.items
        : [
            {
              nombre: data.producto || 'Pedido de Postres',
              cantidad: data.cantidad || 1,
              precio: Number(data.total) || 0,
              subtotal: Number(data.total) || 0,
            },
          ];

      items.forEach((item: any, idx: number) => {
        const rowBg = idx % 2 === 0 ? '#FFFFFF' : '#FCFAF8';
        doc.rect(40, currentY, 515, 24).fill(rowBg);

        const cant = Number(item.cantidad) || 1;
        const prec = Number(item.precio) || 0;
        const sub = Number(item.subtotal) || (cant * prec);

        doc.fillColor(darkColor).fontSize(9).font('Helvetica');
        doc.text(String(cant), 50, currentY + 7);
        doc.text(String(item.nombre || item.producto), 110, currentY + 7, { width: 240 });
        doc.text(`Bs. ${prec.toFixed(2)}`, 360, currentY + 7, { width: 90, align: 'right' });
        doc.text(`Bs. ${sub.toFixed(2)}`, 460, currentY + 7, { width: 85, align: 'right' });

        currentY += 24;
      });

      doc.rect(40, tableY, 515, currentY - tableY).strokeColor('#EFE4DC').lineWidth(1).stroke();

      // Resumen Financiero
      const total = Number(data.total) || items.reduce((s: number, i: any) => s + ((Number(i.cantidad) || 1) * (Number(i.precio) || 0)), 0);
      const anticipo = Number(data.anticipo) || (total * 0.40);
      const saldo = Number(data.saldo) || (total - anticipo);

      const resumenY = currentY + 15;
      const boxW = 230;
      const boxX = 325;

      doc.rect(boxX, resumenY, boxW, 85).fill('#FFFBF7').strokeColor(secondaryColor).lineWidth(1).stroke();

      doc.fillColor(darkColor).fontSize(9).font('Helvetica')
        .text('Total del Pedido:', boxX + 15, resumenY + 12);
      doc.font('Helvetica-Bold').text(`Bs. ${total.toFixed(2)}`, boxX + 110, resumenY + 12, { width: 105, align: 'right' });

      doc.fillColor('#15803D').fontSize(9).font('Helvetica')
        .text('40% Anticipo (Pagado QR):', boxX + 15, resumenY + 32);
      doc.font('Helvetica-Bold').text(`Bs. ${anticipo.toFixed(2)}`, boxX + 110, resumenY + 32, { width: 105, align: 'right' });

      doc.rect(boxX + 10, resumenY + 50, boxW - 20, 1).strokeColor('#EFE4DC').stroke();

      doc.fillColor(primaryColor).fontSize(10).font('Helvetica-Bold')
        .text('Saldo contra entrega:', boxX + 15, resumenY + 58);
      doc.text(`Bs. ${saldo.toFixed(2)}`, boxX + 110, resumenY + 58, { width: 105, align: 'right' });

      // Condiciones de Entrega
      const terminosY = resumenY;
      doc.fillColor(darkColor).fontSize(9).font('Helvetica-Bold')
        .text('CONDICIONES DE LA RESERVA', 40, terminosY);
      doc.fillColor(grayColor).fontSize(8).font('Helvetica')
        .text('• Su reserva queda confirmada al verificarse el comprobante de pago.', 40, terminosY + 16, { width: 270 });
      doc.text('• El 60% restante se cancela al momento de retirar su pedido.', 40, terminosY + 30, { width: 270 });
      doc.text('• Retiros: Calle 10 Candelaria #161, El Alto. Cel: +591 73730201.', 40, terminosY + 44, { width: 270 });
      doc.text('• Presenta este documento impreso o digital para recoger tu pedido.', 40, terminosY + 58, { width: 270 });

      // Mensaje de cierre
      doc.fillColor(secondaryColor).fontSize(9).font('Helvetica-Oblique')
        .text('¡Gracias por elegir la dulzura artesanal de Dulces Tentaciones! 🧁✨', 40, resumenY + 105, { align: 'center', width: 515 });

      doc.end();
    } catch (error) {
      console.error('🔥 Error al generar factura de reserva PDF:', error);
      throw new InternalServerErrorException('Error al generar comprobante de reserva');
    }
  }

  // GET /estadisticas-productos (Requisito #8: Gráfico Estadístico)
  async getStatistics() {
    try {
      const sql = `
        SELECT producto, SUM(cantidad) AS total
        FROM pedido
        GROUP BY producto
      `;
      return await this.repositorio.query(sql);
    } catch (error) {
      console.error('🔥 ERROR AL OBTENER ESTADÍSTICAS:', error);
      throw new InternalServerErrorException({ mensaje: 'Error al obtener estadísticas' });
    }
  }
}
