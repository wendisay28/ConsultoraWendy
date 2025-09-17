import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertConsultationSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/consultations", async (req, res) => {
    try {
      // Validate the request body
      const validatedData = insertConsultationSchema.parse(req.body);
      
      // Create consultation in storage
      const consultation = await storage.createConsultation(validatedData);
      
      console.log("Nueva consulta recibida:", {
        id: consultation.id,
        name: consultation.name,
        email: consultation.email,
        service: consultation.service,
        company: consultation.company
      });
      
      // Return success response
      res.status(201).json({
        success: true,
        message: "Consulta enviada exitosamente. Te contactaré pronto.",
        consultationId: consultation.id
      });
      
    } catch (error) {
      console.error("Error creating consultation:", error);
      
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Datos inválidos",
          errors: error.errors.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        });
      }
      
      res.status(500).json({
        success: false,
        message: "Error interno del servidor. Intenta nuevamente."
      });
    }
  });

  // Get all consultations (for future admin panel)
  app.get("/api/consultations", async (req, res) => {
    try {
      const consultations = await storage.getConsultations();
      res.json({
        success: true,
        consultations: consultations
      });
    } catch (error) {
      console.error("Error fetching consultations:", error);
      res.status(500).json({
        success: false,
        message: "Error al obtener consultas"
      });
    }
  });

  // Update consultation status
  app.patch("/api/consultations/:id/status", async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      if (!status || !["new", "contacted", "converted", "closed"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Estado inválido"
        });
      }
      
      const updatedConsultation = await storage.updateConsultationStatus(id, status);
      
      if (!updatedConsultation) {
        return res.status(404).json({
          success: false,
          message: "Consulta no encontrada"
        });
      }
      
      res.json({
        success: true,
        consultation: updatedConsultation
      });
    } catch (error) {
      console.error("Error updating consultation:", error);
      res.status(500).json({
        success: false,
        message: "Error al actualizar consulta"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
