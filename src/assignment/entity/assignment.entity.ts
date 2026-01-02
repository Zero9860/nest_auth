import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Assignment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 200 })
  title!: string;

  @Column('text')
  description!: string;

  @Column({ type: 'date' })
  dueDate!: Date;

  @Column({ default: false })
  isSubmitted!: boolean;

  @Column({ nullable: true })
  fileUrl!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
