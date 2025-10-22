import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Campaign {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  campaignName: string;

  @Column({ type: "date" })
  date: Date;

  @Column()
  impressions: number;

  @Column()
  clicks: number;

  @Column({ default: 0 })
  unitsSold: number;

  @Column("decimal", { precision: 10, scale: 2 })
  spend: number;

  @Column("decimal", { precision: 10, scale: 2 })
  sales: number;
}
