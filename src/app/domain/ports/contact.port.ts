import { Observable } from 'rxjs';
import { Contact } from '../../domain/entities/contact.entity';

export interface ContactPort {
 getAll(): Observable<Contact[]>;


}
