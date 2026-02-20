"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createAppointment(data: {
    name: string;
    phone: string;
    email?: string;
    date: string;
    time: string;
    services: string[];
    price: number;
}) {
    try {
        // 1. Find or create user
        let user = await prisma.user.findFirst({
            where: {
                OR: [
                    { phone: data.phone },
                    data.email ? { email: data.email } : {}
                ].filter(condition => Object.keys(condition).length > 0) as any
            }
        });

        if (!user) {
            user = await prisma.user.create({
                data: {
                    name: data.name,
                    phone: data.phone,
                    email: data.email || null,
                },
            });
        }

        // 2. Create appointment
        const appointment = await prisma.appointment.create({
            data: {
                userId: user.id,
                date: new Date(data.date),
                time: data.time,
                services: data.services,
                price: data.price,
            },
        });

        // 3. Update loyalty points (example: 10 points per appointment)
        await prisma.user.update({
            where: { id: user.id },
            data: {
                loyaltyPoints: {
                    increment: 10
                }
            }
        })

        revalidatePath("/");
        return { success: true, appointmentId: appointment.id };
    } catch (error) {
        console.error("Error creating appointment:", error);
        return { success: false, error: "Falha ao agendar. Tente novamente." };
    }
}

export async function getAvailableSlots(date: string) {
    // In a real app, you would check the database for existing appointments on that date
    // and filter out the taken time slots.
    const appointments = await prisma.appointment.findMany({
        where: {
            date: new Date(date),
            status: {
                not: "CANCELLED"
            }
        },
        select: {
            time: true
        }
    });

    const takenSlots = appointments.map(a => a.time);
    return takenSlots;
}
