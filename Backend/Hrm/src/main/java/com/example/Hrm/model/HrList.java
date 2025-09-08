package com.example.Hrm.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class HrList {
    @Id
    private int HrId;
    private String HrName;

    public HrList(int hrId, String hrName) {
        HrId = hrId;
        HrName = hrName;
    }

    public HrList() {

    }
}
