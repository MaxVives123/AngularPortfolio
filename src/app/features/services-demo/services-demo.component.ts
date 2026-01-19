import { Component, OnInit } from '@angular/core';
import { LoggerService } from './services/logger.service';
import { DataService } from './services/data.service';

@Component({
  selector: 'app-services-demo',
  templateUrl: './services-demo.component.html',
  styleUrls: ['./services-demo.component.scss'],
  providers: [] // Servicios a nivel de componente si es necesario
})
export class ServicesDemoComponent implements OnInit {
  data: any[] = [];
  logs: string[] = [];

  constructor(
    private logger: LoggerService,
    private dataService: DataService
  ) {
    this.logger.log('✅ ServicesDemoComponent constructor - Servicios inyectados');
  }

  ngOnInit(): void {
    this.loadData();
    this.logs = this.logger.getLogs();
  }

  loadData(): void {
    this.data = this.dataService.getData();
    this.logger.log('📥 Datos cargados desde DataService');
    this.updateLogs();
  }

  addItem(): void {
    const newItem = { id: this.data.length + 1, name: `Item ${this.data.length + 1}` };
    this.dataService.addData(newItem);
    this.loadData();
    this.logger.log(`➕ Nuevo item agregado: ${newItem.name}`);
    this.updateLogs();
  }

  clearLogs(): void {
    this.logger.clear();
    this.updateLogs();
  }

  private updateLogs(): void {
    this.logs = this.logger.getLogs();
  }
}
