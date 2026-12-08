import { PartialType } from '@nestjs/swagger';
import { CreateReferenciaDto } from './create-referencia.dto.js';

export class UpdateReferenciaDto extends PartialType(CreateReferenciaDto) {}
