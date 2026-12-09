package com.myward.resident.controller;

import com.myward.resident.dto.VoterLookupResponse;
import com.myward.resident.service.VoterLookupService;
import jakarta.annotation.security.PermitAll;
import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

@Path("/api/v1/voters")
@Produces(MediaType.APPLICATION_JSON)
public class VoterController {

    @Inject
    VoterLookupService voterLookupService;

    @GET
    @Path("/{voterId}")
    @PermitAll
    public Response lookup(@PathParam("voterId") String voterId) {
        VoterLookupResponse response = voterLookupService.lookupByVoterId(voterId);
        return Response.ok(response).build();
    }
}
