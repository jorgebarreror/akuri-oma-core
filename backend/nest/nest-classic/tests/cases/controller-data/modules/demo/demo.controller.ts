import { Controller } from '@nestjs/common';
import { PrismaService } from '../../../core/prisma/prisma.service.js';
@Controller('demo')
export class DemoController { constructor(private readonly prisma: PrismaService) {} }
