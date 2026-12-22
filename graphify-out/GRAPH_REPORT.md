# Graph Report - fixer-backend-erp  (2026-12-22)

## Corpus Check
- 421 files · ~254,899 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 7, .example 3, .conf 1)

## Summary
- 4316 nodes · 12406 edges · 226 communities (103 shown, 123 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 601 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3270bf56`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- @nestjs/mongoose
- people.module.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- AppliancesController
- technician-platform.module.ts
- shop.spec.ts
- appliance.dto.ts
- BookingsService
- settlement.ts
- technician-schedule.ts
- auth.module.ts
- leads.service.ts
- PayService
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- visits.service.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- UsersService
- elasticsearch
- TechnicianOnboardingController
- bill-email.service.ts
- PartOrdersService
- .buildQuote
- JobCompletionService
- ops-queue.service.ts
- GstBreakdownDto
- TechnicianAuthService
- CasePromiseController
- build-shop-api-docx.py
- scripts
- StaffController
- elasticsearch
- compilerOptions
- AuthService
- stock.service.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- TechniciansService
- technician-jobs.controller.ts
- BranchScopedRequest
- PerformanceSummaryController
- part-orders.service.ts
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- create-part-order.dto.ts
- wishlist.dto.ts
- JobSheetService
- steps
- settlements.service.spec.ts
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- OpsController
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- booking.schema.ts
- TechnicianEngineService
- seed-spare-parts.js
- MoneyService
- upload-to-cloudinary.ts
- stock.dto.ts
- PartOrdersController
- app.controller.ts
- StockController
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- admin.service.ts
- ServicesService
- VisitsController
- TechnicianSparePartsController
- TechnicianPartRequestOperationDto
- job-sheet-defaults.ts
- StockService
- branch-scope.guard.ts
- home-data.integration.spec.ts
- AdminOffersController
- jest
- booking-change-history.ts
- AppliancesService
- SparePartsService
- fix-spare-part-unit-prices.js
- OnboardingAnalyticsService
- eslint.config.mjs
- TechnicianPartRequestsController
- TechnicianProfileController
- case-promise.dto.ts
- TokenService
- SettlementsService
- UpdateOpsPendingWorkDto
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EarningsService
- CreateShopPartHelpDto
- mongoose
- TechnicianAdminService
- InstallationController
- Prop
- fixxer-autodeploy.sh
- AddCartItemDto
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- BranchReportService
- OffersService
- quality-checks.sh
- JobPaymentAdminController
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- TechnicianVerificationService
- OffersController
- cart.schema.ts
- CreateServiceablePincodeDto
- CaseDeskService
- seed-shop-appliances.ts
- SignDayDto
- UpdateOpsSettingsDto
- BookingsController
- CreateServiceDto
- .getHome
- AdminPartRequestsController
- .bulkUpload
- EmailPreviewController
- ops-settings.service.ts
- OpsSettingsService
- shop-part-help.service.ts
- image-urls.ts
- seed-admin.js
- overrides
- seed-allowed-pincodes.ts
- FeedbackController
- bookings.controller.ts
- .claimJob
- PeopleService
- CreateSparePartDto

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 188 edges
2. `mongoose` - 179 edges
3. `@nestjs/mongoose` - 178 edges
4. `Roles()` - 110 edges
5. `BookingsService` - 91 edges
6. `BookingDocument` - 68 edges
7. `Booking` - 66 edges
8. `CurrentTechnician` - 65 edges
9. `@nestjs/swagger` - 61 edges
10. `AdminController` - 58 edges

## Surprising Connections (you probably didn't know these)
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `toSlot()` --calls--> `assertValidSlot()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/technician-engine/technician-schedule.ts
- `CasePromise` --references--> `StaffRole`  [EXTRACTED]
  src/case-promise/schemas/case-promise.schema.ts → src/auth/staff-roles.ts
- `StaffAccessDto` --references--> `StaffRole`  [EXTRACTED]
  src/staff/staff.dto.ts → src/auth/staff-roles.ts
- `ErpController` --references--> `Roles()`  [EXTRACTED]
  src/erp/erp.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (226 total, 123 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.13
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 3 - "bookings.service.ts"
Cohesion: 0.07
Nodes (34): mongodb-memory-server, @nestjs/testing, AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES, BookingDocument (+26 more)

### Community 4 - "@nestjs/mongoose"
Cohesion: 0.05
Nodes (30): bcrypt, @nestjs/mongoose, supertest, AppModule, LIVE_JOB_STATUSES, AuthTokens, AllowedPincode, AllowedPincodeDocument (+22 more)

### Community 5 - "people.module.ts"
Cohesion: 0.06
Nodes (27): DeskCaller, OPS_OWNER, SETTLEMENT_STEP, Stamped, TimelineEvent, TodoItem, PayTermsDocument, PUNCHES (+19 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.08
Nodes (26): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES (+18 more)

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (57): author, description, devDependencies, dotenv@^17.4.2, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0 (+49 more)

### Community 10 - "technician-platform.module.ts"
Cohesion: 0.06
Nodes (36): AdminModule, AuthModule, BookingsModule, Booking, BookingSchema, CasePromiseModule, CustomerAppliancesModule, CustomerApplianceSchema (+28 more)

### Community 11 - "shop.spec.ts"
Cohesion: 0.18
Nodes (14): InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, money() (+6 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.21
Nodes (17): ApplianceResponseDto, CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto (+9 more)

### Community 13 - "BookingsService"
Cohesion: 0.10
Nodes (5): BookingAuditContext, BookingsService, getServiceNow(), isTechOccupyingStatus(), isFixxerStaff()

### Community 14 - "settlement.ts"
Cohesion: 0.10
Nodes (29): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+21 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.07
Nodes (38): BookingSlotShiftScheduler, TERMINAL_BOOKING_STATUSES, assertNotInPast(), assertValidSlot(), cascade(), describeSlotClash(), formatServiceTime(), freeSlots() (+30 more)

### Community 16 - "auth.module.ts"
Cohesion: 0.13
Nodes (8): QuickLoginRateLimitGuard, EmailOtpSession, EmailOtpSessionSchema, JwtStrategy, assertFixxerCodeConfigured(), jwtSecret(), setupSwagger(), bootstrap()

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "PayService"
Cohesion: 0.06
Nodes (15): PayController, CreatePayRequestDto, CreateRateCardDto, DecideDto, DisputeEarningDto, PayMonthDto, PayTermsDto, ProposeAmountDto (+7 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.12
Nodes (32): assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob(), assertCanEditJobSheet() (+24 more)

### Community 22 - "class-validator"
Cohesion: 0.05
Nodes (10): class-transformer, class-validator, UpdateFeedbackFollowUpDto, FEEDBACK_FOLLOW_UP_STATUSES, BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto, ShopPartHelpQueryDto (+2 more)

### Community 23 - "@nestjs/swagger"
Cohesion: 0.25
Nodes (10): @nestjs/common, @nestjs/passport, @nestjs/swagger, Roles(), RolesGuard, JWT_AUTH, AdminRequest, CreateOfferDto (+2 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (27): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+19 more)

### Community 25 - "visits.service.ts"
Cohesion: 0.06
Nodes (29): CustomerAppliance, CustomerApplianceDocument, resolveTechnicianId(), JobSheetSaveBody, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument, PartInventoryTransactionSchema (+21 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0 (+31 more)

### Community 29 - "UsersService"
Cohesion: 0.10
Nodes (6): @nestjs/jwt, EmailOtpService, EmailOtpSessionDocument, UserDocument, isDuplicateKey(), UsersService

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "bill-email.service.ts"
Cohesion: 0.07
Nodes (35): RFC-2047, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService, encodeAddress(), encodeHeader() (+27 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.08
Nodes (14): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+6 more)

### Community 34 - ".buildQuote"
Cohesion: 0.08
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 35 - "JobCompletionService"
Cohesion: 0.14
Nodes (3): JobCompletionController, JobCompletionService, presentCompletionBooking()

### Community 36 - "ops-queue.service.ts"
Cohesion: 0.21
Nodes (4): OpsQueueScheduler, formatAge(), OpsQueueService, OpsThresholds

### Community 37 - "GstBreakdownDto"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "StaffController"
Cohesion: 0.08
Nodes (6): StaffController, CreateBranchDto, CreateStaffDto, SetPasswordDto, StaffAccessDto, StaffService

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 47 - "stock.service.ts"
Cohesion: 0.10
Nodes (25): JobExpense, JobExpenseDocument, JobExpenseSchema, GoodsReceipt, GoodsReceiptSchema, PurchaseLine, PurchaseLineSchema, PurchaseOrder (+17 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.14
Nodes (19): SEED_JSON, buildSkuIndex(), loadSeedProducts(), slugForSku(), AcStockType, AcStockUploadFile, AcStockUploadItem, CloudinaryManifest (+11 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildHighlights(), buildProduct(), buildTechnicalDescription(), calcPrice(), coolingBtu(), DATA_JSON (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.17
Nodes (7): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopProductType, WishlistService

### Community 54 - "TechniciansService"
Cohesion: 0.07
Nodes (4): liveJobQuery(), TechniciansController, build(), TechniciansService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.12
Nodes (12): paymentWebhookSecret(), webhookSecretMatches(), CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard, JobCompletionBodyDto, MapSerialDto (+4 more)

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.07
Nodes (11): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryController, PerformanceSummaryQueryDto, PerformanceSummaryScheduler, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate() (+3 more)

### Community 58 - "part-orders.service.ts"
Cohesion: 0.08
Nodes (33): Appliance, ApplianceDocument, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec (+25 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.18
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.14
Nodes (4): ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "wishlist.dto.ts"
Cohesion: 0.16
Nodes (5): AddWishlistItemDto, SoftWishlistSnapshotDto, SyncWishlistDto, WishlistItemIdParams, WishlistItemRefDto

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "settlements.service.spec.ts"
Cohesion: 0.05
Nodes (63): Feedback, FeedbackDocument, FeedbackSchema, MoneyModule, PayTermsService, PayRequest, PayRequestDocument, PayRequestSchema (+55 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.10
Nodes (11): AppliancesModule, GstModule, OffersModule, SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopWishlistSchema (+3 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.20
Nodes (18): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), skuImageDir() (+10 more)

### Community 73 - "dotenv"
Cohesion: 0.13
Nodes (8): serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry(), NON_OCCUPYING

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.21
Nodes (18): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+10 more)

### Community 76 - "booking.schema.ts"
Cohesion: 0.07
Nodes (31): sealCode(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey(), fixxerCodesMatch(), issueFixxerCode(), SECRET_FIELDS (+23 more)

### Community 77 - "TechnicianEngineService"
Cohesion: 0.08
Nodes (6): TechnicianEngineService, toHttp(), buildJobsService(), buildService(), presentTechnicianBooking(), TechnicianJobsService

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "MoneyService"
Cohesion: 0.05
Nodes (19): MoneyController, toPaise(), AcceptHandoverDto, CountHandoverDto, IgnoreBankLineDto, ImportBankLinesDto, MatchBankLineDto, OpenHandoverDto (+11 more)

### Community 80 - "upload-to-cloudinary.ts"
Cohesion: 0.16
Nodes (26): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+18 more)

### Community 81 - "stock.dto.ts"
Cohesion: 0.20
Nodes (11): ClearQuarantineDto, ConsumableDto, CountDto, CreatePurchaseOrderDto, JobExpenseDto, MoveDto, PurchaseLineDto, ReceiveGoodsDto (+3 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 88 - "CartService"
Cohesion: 0.24
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 89 - "auth.controller.ts"
Cohesion: 0.30
Nodes (8): AuthTokenResponseDto, ChangePasswordDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 94 - "VisitsController"
Cohesion: 0.12
Nodes (4): OWNER_ROLES, STAFF_ROLES, VISIT_STATUSES, VisitsController

### Community 96 - "TechnicianPartRequestOperationDto"
Cohesion: 0.30
Nodes (8): AdminCreatePartRequestDto, CreateTechnicianPartRequestDto, TechnicianPartRequestHandoverDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, TECHNICIAN_PART_REQUEST_STATUSES

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 98 - "StockService"
Cohesion: 0.17
Nodes (4): isDuplicate(), objectId(), paise(), StockService

### Community 99 - "branch-scope.guard.ts"
Cohesion: 0.14
Nodes (7): @nestjs/core, ROLES_KEY, BRANCH_SCOPE_KEY, BranchScopeGuard, RECORDS, RecordScopeGuard, ScopedRequest

### Community 100 - "home-data.integration.spec.ts"
Cohesion: 0.21
Nodes (9): OfferInput, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience, OfferDocument, OfferSchema, OfferTheme (+1 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking-change-history.ts"
Cohesion: 0.24
Nodes (8): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, BookingChangeEventInput, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS

### Community 104 - "AppliancesService"
Cohesion: 0.14
Nodes (6): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesService

### Community 105 - "SparePartsService"
Cohesion: 0.07
Nodes (4): SearchService, SparePartsController, literalSearchRegex(), SparePartsService

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 110 - "TechnicianProfileController"
Cohesion: 0.12
Nodes (3): buildProfile(), TechnicianProfileController, TechnicianProfileService

### Community 111 - "case-promise.dto.ts"
Cohesion: 0.29
Nodes (9): StaffRole, CasePromiseQueryDto, CreateCasePromiseDto, LogContactDto, UpdateCasePromiseDto, CasePromiseStatus, CasePromiseType, CONTACT_CHANNELS (+1 more)

### Community 113 - "SettlementsService"
Cohesion: 0.06
Nodes (18): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, SettlementScheduler, SettlementsController, AddSettlementAdjustmentDto, MarkSettlementPayableDto (+10 more)

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 121 - "mongoose"
Cohesion: 0.05
Nodes (35): mongoose, branchFilter(), CASE_PROMISE_STATUSES, CASE_PROMISE_TYPES, CasePromise, CasePromiseDocument, CasePromiseSchema, ContactAttempt (+27 more)

### Community 125 - "Prop"
Cohesion: 0.28
Nodes (11): AdditionalCharge, AddressData, BookingChangeHistoryEntry, GpsLocation, InvoiceData, InvoiceLineSnapshot, JobCompletionData, JobDetails (+3 more)

### Community 127 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 135 - "BranchReportService"
Cohesion: 0.26
Nodes (4): BranchReportService, eitherForm(), istStart(), paise()

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 154 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 158 - "seed-shop-appliances.ts"
Cohesion: 0.33
Nodes (6): images, SeedItem, seedItems, seedShopAppliances(), ShopCategory, toApplianceDocument()

### Community 170 - "ops-settings.service.ts"
Cohesion: 0.39
Nodes (4): DEFAULT_OPS_THRESHOLDS, OPS_SETTINGS_KEY, OpsSettings, OpsSettingsDocument

### Community 173 - "shop-part-help.service.ts"
Cohesion: 0.08
Nodes (9): plainText(), sanitizeContact(), PartOrdersModule, QuoteShopPartHelpDto, ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema, ShopPartHelpModule (+1 more)

### Community 181 - "image-urls.ts"
Cohesion: 0.60
Nodes (5): filterAndRankImageUrls(), imageContentKey(), isProductImageUrl(), isRejectedImageUrl(), upscaleMarketplaceImageUrl()

### Community 182 - "seed-admin.js"
Cohesion: 0.40
Nodes (3): bcrypt, mongoose, UserSchema

### Community 184 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 199 - "FeedbackController"
Cohesion: 0.06
Nodes (4): FeedbackFollowUpQueryDto, SubmitFeedbackDto, FeedbackController, FeedbackService

### Community 200 - "bookings.controller.ts"
Cohesion: 0.43
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 202 - ".claimJob"
Cohesion: 0.31
Nodes (4): SlotEligibility, categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories()

### Community 203 - "PeopleService"
Cohesion: 0.06
Nodes (12): PeopleController, AdminPunchDto, CorrectTimesheetDto, DeclareAvailabilityDto, PublishShiftDto, PUNCH_TYPES, ReasonedDto, RejectPunchDto (+4 more)

## Knowledge Gaps
- **34 isolated node(s):** `FIXXER_LOCKED`, `CONTACTED`, `CONVERTED`, `IN_PROGRESS`, `NEW` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1255 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **123 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/swagger` to `bookings.service.ts`, `@nestjs/mongoose`, `people.module.ts`, `spare-parts.service.ts`, `package.json`, `technician-platform.module.ts`, `shop.spec.ts`, `appliance.dto.ts`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `technician-engine.ts`, `admin.controller.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `bill-email.service.ts`, `ops-queue.service.ts`, `GstBreakdownDto`, `ops-settings.service.ts`, `shop-part-help.service.ts`, `stock.service.ts`, `checkout.service.ts`, `technician-jobs.controller.ts`, `PerformanceSummaryController`, `part-orders.service.ts`, `settlements.service.spec.ts`, `shop.module.ts`, `bookings.controller.ts`, `gst.service.ts`, `booking.schema.ts`, `TechnicianEngineService`, `app.controller.ts`, `auth.controller.ts`, `admin.service.ts`, `VisitsController`, `branch-scope.guard.ts`, `home-data.integration.spec.ts`, `SettlementsService`, `mongoose`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **What connects `FIXXER_LOCKED`, `CONTACTED`, `CONVERTED` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `mongoose` to `bookings.service.ts`, `@nestjs/mongoose`, `people.module.ts`, `spare-parts.service.ts`, `package.json`, `technician-platform.module.ts`, `shop.spec.ts`, `appliance.dto.ts`, `settlement.ts`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `PayService`, `visits.service.ts`, `cart.schema.ts`, `dependencies`, `UsersService`, `seed-shop-appliances.ts`, `bill-email.service.ts`, `ops-settings.service.ts`, `shop-part-help.service.ts`, `stock.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `seed-admin.js`, `TechniciansService`, `part-orders.service.ts`, `seed-allowed-pincodes.ts`, `seed-5000-parts.js`, `settlements.service.spec.ts`, `shop.module.ts`, `dotenv`, `seed-spare-parts-v2.js`, `booking.schema.ts`, `TechnicianEngineService`, `seed-spare-parts.js`, `seed.js`, `branch-scope.guard.ts`, `home-data.integration.spec.ts`, `booking-change-history.ts`, `fix-spare-part-unit-prices.js`, `seed-services.js`, `seed-appliances.js`?**
  _High betweenness centrality (0.117) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06740104555638536 - nodes in this community are weakly interconnected._
- **Why does `Roles()` connect `@nestjs/swagger` to `AdminController`, `ShopPartHelpController`, `AppliancesController`, `JobPaymentAdminController`, `leads.service.ts`, `PayService`, `TechnicianPlatformAdminController`, `admin.controller.ts`, `CustomerAppliancesService`, `.updatePendingWork`, `CasePromiseController`, `AdminPartRequestsController`, `EmailPreviewController`, `Param`, `StaffController`, `TechniciansService`, `BranchScopedRequest`, `PerformanceSummaryController`, `OpsController`, `FeedbackController`, `PeopleService`, `MoneyService`, `StockController`, `ServicesService`, `VisitsController`, `AdminOffersController`, `SparePartsService`, `SettlementsService`, `Get`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `@nestjs/mongoose` be split into smaller, more focused modules?**
  _Cohesion score 0.04774083546462063 - nodes in this community are weakly interconnected._