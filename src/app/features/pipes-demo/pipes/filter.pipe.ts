import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  pure: false  // Pipe impuro para detectar cambios en arrays
})
export class FilterPipe implements PipeTransform {
  transform(items: any[], searchTerm: string, property: string): any[] {
    if (!items || !searchTerm) {
      return items;
    }
    
    searchTerm = searchTerm.toLowerCase();
    
    return items.filter(item => {
      const value = item[property];
      return value && value.toString().toLowerCase().includes(searchTerm);
    });
  }
}
