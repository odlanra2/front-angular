import { Component, Input, Output, EventEmitter  } from '@angular/core';

@Component({
  selector: 'app-table',
  imports: [],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class Table {
  @Input() columns: { key: string, label: string }[] = [];
  @Input() data: any[] = [];
  @Input() loading = false;
  @Input() error = '';

  @Output() filterChange = new EventEmitter<any>();
  @Output() sortChange = new EventEmitter<string>();
  @Output() pageChange = new EventEmitter<number>();
  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<number>();

onEdit(row: any) {
  this.edit.emit(row);
}

onDelete(id: number) {
  this.delete.emit(id);
}

  currentPage = 1;

  onFilter(key: string, value: string) {
    this.filterChange.emit({ key, value });
  }

  onSort(key: string) {
    this.sortChange.emit(key);
  }

  onPageChange(page: number) {
    this.currentPage = page;
    this.pageChange.emit(page);
  }
}
