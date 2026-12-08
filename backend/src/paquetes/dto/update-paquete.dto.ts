import { PartialType } from '@nestjs/swagger';
import { CreatePaqueteDto } from './create-paquete.dto.js';

export class UpdatePaqueteDto extends PartialType(CreatePaqueteDto) {}
